import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID, webcrypto } from "node:crypto";
import worker from "../apps/api/src/index.js";
import { createInMemoryD1 } from "./helpers/in-memory-d1.mjs";

function environment(){
  const local=createInMemoryD1();
  return {env:{DB:local.DB},close:()=>local.DB.close(),sqlite:local.sqlite};
}

async function call(env,path,{method="GET",token,body,ip="203.0.113.77",cookie}={}){
  const headers={"CF-Connecting-IP":ip};
  if(token)headers.Authorization="Bearer "+token;
  if(cookie)headers.Cookie=cookie;
  if(body!==undefined)headers["content-type"]="application/json";
  const request=new Request("https://watch-together.test"+path,{
    method,
    headers,
    body:body===undefined?undefined:JSON.stringify(body)
  });
  const response=await worker.fetch(request,env);
  const data=await response.json().catch(()=>({}));
  return {status:response.status,headers:response.headers,data};
}

async function register(env,role){
  const suffix=randomUUID().replaceAll("-","").slice(0,8);
  const email=`wt-${role}-${suffix}@example.invalid`;
  const username=(`wt${role.replace(/[^a-zA-Z0-9_]/g,"")}${suffix}`).slice(0,24);
  const password="WatchTogether-Test!2026";
  const result=await call(env,"/api/auth/register",{
    method:"POST",
    body:{email,username,displayName:`Test ${role}`,password}
  });
  assert.equal(result.status,201,JSON.stringify(result.data));
  assert.ok(result.data.token);
  assert.ok(result.data.user.user_id);
  return {id:result.data.user.user_id,email,username,password,token:result.data.token,profile:result.data.user};
}

async function addFriend(env,requester,recipient){
  const sent=await call(env,"/api/friend-requests",{
    method:"POST",token:requester.token,body:{friendTag:recipient.profile.friend_tag}
  });
  assert.equal(sent.status,201,JSON.stringify(sent.data));
  const inbox=await call(env,"/api/friend-requests",{token:recipient.token});
  assert.equal(inbox.status,200);
  const item=inbox.data.requests.find(row=>row.user_id===requester.id);
  assert.ok(item,"recipient should receive the pending friend request");
  const accepted=await call(env,`/api/friend-requests/${item.id}/accept`,{
    method:"POST",token:recipient.token,body:{}
  });
  assert.equal(accepted.status,200,JSON.stringify(accepted.data));
}

test("real Worker routes register, log in and protect authenticated endpoints",async()=>{
  const {env,close}=environment();
  try{
    const anonymous=await call(env,"/api/me");
    assert.equal(anonymous.status,401);

    const account=await register(env,"auth");
    const me=await call(env,"/api/me",{token:account.token});
    assert.equal(me.status,200);
    assert.equal(me.data.user.user_id,account.id);

    const login=await call(env,"/api/auth/login",{
      method:"POST",
      body:{email:account.email,password:account.password}
    });
    assert.equal(login.status,200,JSON.stringify(login.data));
    assert.ok(login.data.token);
    assert.equal(login.data.user.user_id,account.id);

    const logout=await call(env,"/api/auth/logout",{
      method:"POST",token:login.data.token,body:{}
    });
    assert.equal(logout.status,200);
    const loggedOut=await call(env,"/api/me",{token:login.data.token});
    assert.equal(loggedOut.status,401);
  }finally{close()}
});

test("two accounts complete friend, DM, read receipt, search and reaction flows with privacy boundaries",async()=>{
  const {env,close}=environment();
  try{
    const alice=await register(env,"alice");
    const bob=await register(env,"bob");
    const stranger=await register(env,"stranger");
    await addFriend(env,alice,bob);

    const sent=await call(env,"/api/dm",{
      method:"POST",
      token:alice.token,
      body:{to:bob.id,type:"text",body:"Nonton bareng Watch Together malam ini"}
    });
    assert.equal(sent.status,201,JSON.stringify(sent.data));
    const messageId=sent.data.message.id;
    assert.ok(messageId);

    const bobInbox=await call(env,"/api/dm?with="+encodeURIComponent(alice.id),{token:bob.token});
    assert.equal(bobInbox.status,200);
    const received=bobInbox.data.messages.find(row=>row.id===messageId);
    assert.ok(received);
    assert.equal(received.sender_id,alice.id);
    assert.equal(received.display_name,alice.profile.display_name);
    assert.ok(received.read_at,"opening the conversation should persist a read receipt");

    const search=await call(env,"/api/dm/search?with="+encodeURIComponent(alice.id)+"&q="+encodeURIComponent("Watch Together"),{token:bob.token});
    assert.equal(search.status,200);
    assert.ok(search.data.messages.some(row=>row.id===messageId));

    const nonFriendSearch=await call(env,"/api/dm/search?with="+encodeURIComponent(alice.id)+"&q=Watch",{token:stranger.token});
    assert.equal(nonFriendSearch.status,403);
    const nonFriendConversation=await call(env,"/api/dm?with="+encodeURIComponent(alice.id),{token:stranger.token});
    assert.equal(nonFriendConversation.status,403);

    const bobReaction=await call(env,`/api/dm/${messageId}/reactions`,{
      method:"POST",token:bob.token,body:{emoji:"❤️"}
    });
    assert.equal(bobReaction.status,200);
    assert.equal(bobReaction.data.count,1);
    assert.equal(bobReaction.data.reacted,true);

    const aliceReaction=await call(env,`/api/dm/${messageId}/reactions`,{
      method:"POST",token:alice.token,body:{emoji:"❤️"}
    });
    assert.equal(aliceReaction.status,200);
    assert.equal(aliceReaction.data.count,2);
    assert.equal(aliceReaction.data.reacted,true);

    const aliceInbox=await call(env,"/api/dm?with="+encodeURIComponent(bob.id),{token:alice.token});
    const reacted=aliceInbox.data.messages.find(row=>row.id===messageId);
    assert.deepEqual(reacted.reactions,[{emoji:"❤️",count:2,reacted:true}]);

    const toggleOff=await call(env,`/api/dm/${messageId}/reactions`,{
      method:"POST",token:alice.token,body:{emoji:"❤️"}
    });
    assert.equal(toggleOff.status,200);
    assert.equal(toggleOff.data.count,1);
    assert.equal(toggleOff.data.reacted,false);

    const invalidEmoji=await call(env,`/api/dm/${messageId}/reactions`,{
      method:"POST",token:bob.token,body:{emoji:"🚀"}
    });
    assert.equal(invalidEmoji.status,400);

    const strangerReaction=await call(env,`/api/dm/${messageId}/reactions`,{
      method:"POST",token:stranger.token,body:{emoji:"👍"}
    });
    assert.equal(strangerReaction.status,404);
  }finally{close()}
});

test("public room auto-join is idempotent and room chat/playback events persist across accounts",async()=>{
  const {env,close}=environment();
  try{
    const host=await register(env,"host");
    const guest=await register(env,"guest");
    const outsider=await register(env,"outsider");
    await addFriend(env,host,guest);

    const created=await call(env,"/api/rooms",{
      method:"POST",token:host.token,
      body:{title:"Local integration room",videoUrl:"https://www.youtube.com/watch?v=jNQXAC9IVRw",visibility:"public"}
    });
    assert.equal(created.status,201,JSON.stringify(created.data));
    const roomId=created.data.room.id;

    const firstJoin=await call(env,`/api/rooms/${roomId}`,{token:guest.token});
    assert.equal(firstJoin.status,200,JSON.stringify(firstJoin.data));
    assert.ok(firstJoin.data.members.some(row=>row.user_id===guest.id));
    const joinEvents=firstJoin.data.events.filter(row=>row.event_type==="member.joined");
    assert.equal(joinEvents.length,1);

    const repeatedJoin=await call(env,`/api/rooms/${roomId}`,{token:guest.token});
    assert.equal(repeatedJoin.status,200);
    const secondJoinEvents=repeatedJoin.data.events.filter(row=>row.event_type==="member.joined");
    assert.equal(secondJoinEvents.length,1,"reloading an already active public membership must not duplicate member.joined");

    const chat=await call(env,`/api/rooms/${roomId}/messages`,{
      method:"POST",token:guest.token,body:{body:"Halo dari akun kedua"}
    });
    assert.equal(chat.status,201,JSON.stringify(chat.data));
    const hostMessages=await call(env,`/api/rooms/${roomId}/messages`,{token:host.token});
    assert.ok(hostMessages.data.messages.some(row=>row.user_id===guest.id&&row.body==="Halo dari akun kedua"));

    const playback=await call(env,`/api/rooms/${roomId}/playback`,{
      method:"POST",token:host.token,body:{state:"playing",seconds:42}
    });
    assert.equal(playback.status,200,JSON.stringify(playback.data));
    const events=await call(env,`/api/rooms/${roomId}/events?after=0`,{token:guest.token});
    assert.ok(events.data.events.some(row=>row.event_type==="message.created"));
    assert.ok(events.data.events.some(row=>row.event_type==="playback.changed"));

    const privateRoom=await call(env,"/api/rooms",{
      method:"POST",token:host.token,
      body:{title:"Private test room",videoUrl:"https://youtu.be/jNQXAC9IVRw",visibility:"private"}
    });
    assert.equal(privateRoom.status,201,JSON.stringify(privateRoom.data));
    const denied=await call(env,`/api/rooms/${privateRoom.data.room.id}`,{token:outsider.token});
    assert.equal(denied.status,403);

    const joinedPrivate=await call(env,`/api/rooms/${privateRoom.data.room.id}/join`,{
      method:"POST",token:guest.token,body:{inviteToken:privateRoom.data.inviteToken}
    });
    assert.equal(joinedPrivate.status,200,JSON.stringify(joinedPrivate.data));
    const privateAccess=await call(env,`/api/rooms/${privateRoom.data.room.id}`,{token:guest.token});
    assert.equal(privateAccess.status,200);
    assert.ok(privateAccess.data.members.some(row=>row.user_id===guest.id));
  }finally{close()}
});

test("authenticated DM write-action limit returns 429 before the 31st persisted message",async()=>{
  const {env,close,sqlite}=environment();
  try{
    const sender=await register(env,"sender");
    const recipient=await register(env,"recipient");
    await addFriend(env,sender,recipient);

    for(let index=1;index<=30;index++){
      const result=await call(env,"/api/dm",{
        method:"POST",token:sender.token,
        body:{to:recipient.id,type:"text",body:`rate-limit message ${index}`}
      });
      assert.equal(result.status,201,`message ${index} should be allowed: ${JSON.stringify(result.data)}`);
    }
    const blocked=await call(env,"/api/dm",{
      method:"POST",token:sender.token,
      body:{to:recipient.id,type:"text",body:"this 31st message must be blocked"}
    });
    assert.equal(blocked.status,429);
    assert.ok(Number(blocked.headers.get("Retry-After"))>0);
    const persisted=sqlite.prepare("SELECT COUNT(*) AS count FROM dm_messages WHERE sender_id=? AND recipient_id=?").get(sender.id,recipient.id);
    assert.equal(Number(persisted.count),30,"the blocked request must not persist a message");
  }finally{close()}
});


test("profile visibility and friend activity are enforced by authenticated Worker routes",async()=>{
  const {env,close}=environment();
  try{
    const alice=await register(env,"privacy-viewer");
    const bob=await register(env,"privacy-friend");
    const stranger=await register(env,"privacy-stranger");
    await addFriend(env,alice,bob);

    const privateProfile=await call(env,"/api/profile",{
      method:"PATCH",token:bob.token,
      body:{profileVisibility:"private",historyVisibility:"private"}
    });
    assert.equal(privateProfile.status,200,JSON.stringify(privateProfile.data));

    const strangerProfile=await call(env,"/api/profiles/"+encodeURIComponent(bob.profile.friend_tag),{token:stranger.token});
    assert.equal(strangerProfile.status,403);
    const friendProfile=await call(env,"/api/profiles/"+encodeURIComponent(bob.profile.friend_tag),{token:alice.token});
    assert.equal(friendProfile.status,200);
    assert.equal(friendProfile.data.stats,null);
    assert.deepEqual(friendProfile.data.history,[]);

    const hiddenSearch=await call(env,"/api/users/search?tag="+encodeURIComponent(bob.username),{token:stranger.token});
    assert.equal(hiddenSearch.status,200);
    assert.ok(!hiddenSearch.data.users.some(row=>row.user_id===bob.id));

    const shared=await call(env,"/api/profile",{
      method:"PATCH",token:bob.token,
      body:{profileVisibility:"friends",historyVisibility:"friends"}
    });
    assert.equal(shared.status,200);
    const publicRoom=await call(env,"/api/rooms",{
      method:"POST",token:bob.token,
      body:{title:"Friend activity public",videoUrl:"https://youtu.be/jNQXAC9IVRw",visibility:"public"}
    });
    assert.equal(publicRoom.status,201);
    const privateRoom=await call(env,"/api/rooms",{
      method:"POST",token:bob.token,
      body:{title:"Friend activity private",videoUrl:"https://youtu.be/jNQXAC9IVRw",visibility:"private"}
    });
    assert.equal(privateRoom.status,201);

    const activity=await call(env,"/api/friends/activity?limit=20",{token:alice.token});
    assert.equal(activity.status,200);
    const bobActivity=activity.data.activities.find(row=>row.user_id===bob.id);
    assert.ok(bobActivity,"accepted friends with shared history should appear");
    assert.equal(bobActivity.room_title,"Friend activity public","private-room watches must never appear in shared activity");

    const privateHistory=await call(env,"/api/profile",{
      method:"PATCH",token:bob.token,body:{historyVisibility:"private"}
    });
    assert.equal(privateHistory.status,200);
    const hiddenActivity=await call(env,"/api/friends/activity",{token:alice.token});
    assert.equal(hiddenActivity.status,200);
    assert.ok(!hiddenActivity.data.activities.some(row=>row.user_id===bob.id));
  }finally{close()}
});

test("private room invitations can be received and accepted entirely through the Worker API",async()=>{
  const {env,close}=environment();
  try{
    const host=await register(env,"invite-host");
    const guest=await register(env,"invite-guest");
    await addFriend(env,host,guest);

    const created=await call(env,"/api/rooms",{
      method:"POST",token:host.token,
      body:{title:"Private invitation integration",videoUrl:"https://youtu.be/jNQXAC9IVRw",visibility:"private"}
    });
    assert.equal(created.status,201,JSON.stringify(created.data));
    const roomId=created.data.room.id;

    const sent=await call(env,"/api/room-invites",{
      method:"POST",token:host.token,body:{roomId,inviteeId:guest.id}
    });
    assert.equal(sent.status,201,JSON.stringify(sent.data));
    assert.ok(sent.data.inviteId);

    const inbox=await call(env,"/api/room-invites",{token:guest.token});
    assert.equal(inbox.status,200);
    const invite=inbox.data.invites.find(row=>row.id===sent.data.inviteId);
    assert.ok(invite,"only the invited account should receive the invite");

    const accepted=await call(env,`/api/room-invites/${invite.id}/respond`,{
      method:"POST",token:guest.token,body:{action:"accept"}
    });
    assert.equal(accepted.status,200,JSON.stringify(accepted.data));
    assert.equal(accepted.data.roomId,roomId);

    const access=await call(env,`/api/rooms/${roomId}`,{token:guest.token});
    assert.equal(access.status,200,JSON.stringify(access.data));
    assert.ok(access.data.members.some(row=>row.user_id===guest.id));
    assert.ok(access.data.events.some(row=>row.event_type==="member.joined"));
  }finally{close()}
});

test("viewing a friend's profile closes stale watch sessions and reports a truthful offline status",async()=>{
  const {env,close,sqlite}=environment();
  try{
    const viewer=await register(env,"profileviewer");
    const friend=await register(env,"profilefriend");
    await addFriend(env,viewer,friend);

    const created=await call(env,"/api/rooms",{
      method:"POST",token:friend.token,
      body:{title:"Stale statistics regression",visibility:"public",videoUrl:"https://youtu.be/AbCdEfGhI12"}
    });
    assert.equal(created.status,201,JSON.stringify(created.data));
    const roomId=created.data.room.id;
    const joined=await call(env,"/api/rooms/"+roomId,{token:friend.token});
    assert.equal(joined.status,200,JSON.stringify(joined.data));

    sqlite.prepare("UPDATE sessions SET last_seen_at=datetime('now','-25 minutes') WHERE user_id=?").run(friend.id);
    sqlite.prepare("UPDATE profiles SET presence='online' WHERE user_id=?").run(friend.id);
    sqlite.prepare("UPDATE watch_sessions SET started_at=datetime('now','-3 days'),ended_at=NULL,duration_seconds=0 WHERE user_id=? AND room_id=?").run(friend.id,roomId);

    const profile=await call(env,"/api/profiles/"+encodeURIComponent(friend.profile.friend_tag),{token:viewer.token});
    assert.equal(profile.status,200,JSON.stringify(profile.data));
    assert.equal(profile.data.profile.presence,"offline","stale heartbeat must not be presented as online");
    assert.ok(profile.data.stats.watchSeconds>=72*3600-120,"closed session duration should reflect the elapsed session");
    const stale=sqlite.prepare("SELECT ended_at,duration_seconds FROM watch_sessions WHERE user_id=? AND room_id=?").get(friend.id,roomId);
    assert.ok(stale.ended_at,"opening a friend's profile should finalize stale watch sessions");
    assert.ok(stale.duration_seconds>=72*3600-120);

    const second=await call(env,"/api/profiles/"+encodeURIComponent(friend.profile.friend_tag),{token:viewer.token});
    assert.equal(second.status,200);
    assert.equal(second.data.stats.watchSeconds,profile.data.stats.watchSeconds,"reopening the profile must not keep accumulating time");

    const activeRoom=await call(env,"/api/rooms",{
      method:"POST",token:friend.token,
      body:{title:"Active membership regression",visibility:"public",videoUrl:"https://youtu.be/AbCdEfGhI12"}
    });
    assert.equal(activeRoom.status,201,JSON.stringify(activeRoom.data));
    const activeRoomId=activeRoom.data.room.id;
    sqlite.prepare("UPDATE sessions SET last_seen_at=CURRENT_TIMESTAMP WHERE user_id=?").run(friend.id);
    sqlite.prepare("UPDATE profiles SET presence='online' WHERE user_id=?").run(friend.id);
    sqlite.prepare("UPDATE watch_sessions SET started_at=datetime('now','-30 minutes'),ended_at=NULL,duration_seconds=0 WHERE user_id=? AND room_id=?").run(friend.id,activeRoomId);

    const activeProfile=await call(env,"/api/profiles/"+encodeURIComponent(friend.profile.friend_tag),{token:viewer.token});
    assert.equal(activeProfile.data.profile.presence,"online");
    const activeSession=sqlite.prepare("SELECT ended_at FROM watch_sessions WHERE user_id=? AND room_id=?").get(friend.id,activeRoomId);
    assert.equal(activeSession.ended_at,null,"an online user who is still a room member must keep an active watch session");

    sqlite.prepare("UPDATE room_members SET left_at=CURRENT_TIMESTAMP WHERE user_id=? AND room_id=?").run(friend.id,activeRoomId);
    const afterLeaving=await call(env,"/api/profiles/"+encodeURIComponent(friend.profile.friend_tag),{token:viewer.token});
    const finalized=sqlite.prepare("SELECT ended_at,duration_seconds FROM watch_sessions WHERE user_id=? AND room_id=?").get(friend.id,activeRoomId);
    assert.ok(finalized.ended_at,"a logged-in user who has left the room must not accumulate watch time");
    assert.ok(finalized.duration_seconds>=30*60-120);
    assert.ok(afterLeaving.data.stats.watchSeconds>=profile.data.stats.watchSeconds+30*60-120);
  }finally{close()}
});

test("Google Sign-In validates the RS256 token and one-time nonce before linking an existing account",async()=>{
  const {env,close,sqlite}=environment();
  const originalFetch=globalThis.fetch;
  try{
    const clientId="123456789-testclient.apps.googleusercontent.com";
    env.GOOGLE_CLIENT_ID=clientId;

    const keyPair=await webcrypto.subtle.generateKey({
      name:"RSASSA-PKCS1-v1_5",
      modulusLength:2048,
      publicExponent:new Uint8Array([1,0,1]),
      hash:"SHA-256"
    },true,["sign","verify"]);
    const kid="test-google-"+randomUUID();
    const publicJwk=await webcrypto.subtle.exportKey("jwk",keyPair.publicKey);
    publicJwk.kid=kid;
    publicJwk.alg="RS256";
    publicJwk.use="sig";

    globalThis.fetch=async input=>{
      assert.match(String(input),/googleapis\.com\/oauth2\/v3\/certs/);
      return new Response(JSON.stringify({keys:[publicJwk]}),{
        status:200,
        headers:{"Content-Type":"application/json","Cache-Control":"public, max-age=300"}
      });
    };

    const account=await register(env,"google");
    const makeToken=async nonce=>{
      const now=Math.floor(Date.now()/1000);
      const header=Buffer.from(JSON.stringify({alg:"RS256",typ:"JWT",kid})).toString("base64url");
      const claims=Buffer.from(JSON.stringify({
        iss:"https://accounts.google.com",
        aud:clientId,
        sub:"google-sub-"+randomUUID(),
        email:account.email,
        email_verified:true,
        name:"Google Existing Account",
        iat:now,
        exp:now+300,
        nonce
      })).toString("base64url");
      const signingInput=header+"."+claims;
      const signature=await webcrypto.subtle.sign(
        "RSASSA-PKCS1-v1_5",keyPair.privateKey,new TextEncoder().encode(signingInput)
      );
      return signingInput+"."+Buffer.from(signature).toString("base64url");
    };

    const nonceResponse=await call(env,"/api/auth/google/nonce",{ip:"203.0.113.90"});
    assert.equal(nonceResponse.status,200,JSON.stringify(nonceResponse.data));
    assert.ok(nonceResponse.data.nonce);
    const setCookie=nonceResponse.headers.get("set-cookie")||"";
    const cookieValue=setCookie.match(/wt_google_nonce=([^;]+)/)?.[1];
    assert.ok(cookieValue,"nonce must be set in a Secure HttpOnly cookie");
    assert.match(setCookie,/HttpOnly/);
    assert.match(setCookie,/Secure/);

    const credential=await makeToken(nonceResponse.data.nonce);
    const missingCookie=await call(env,"/api/auth/google",{
      method:"POST",body:{credential},ip:"203.0.113.90"
    });
    assert.equal(missingCookie.status,400,"Google login must reject a missing nonce cookie");

    const login=await call(env,"/api/auth/google",{
      method:"POST",body:{credential},cookie:"wt_google_nonce="+cookieValue,ip:"203.0.113.90"
    });
    assert.equal(login.status,200,JSON.stringify(login.data));
    assert.equal(login.data.user.user_id,account.id,"verified matching Google email should link to the existing account");
    assert.ok(login.data.token);

    const linked=sqlite.prepare("SELECT user_id,provider,provider_user_id,email FROM oauth_accounts WHERE provider='google'").get();
    assert.equal(linked.user_id,account.id);
    assert.equal(linked.provider,"google");
    assert.equal(linked.email,account.email);

    const me=await call(env,"/api/me",{token:login.data.token});
    assert.equal(me.status,200);
    assert.equal(me.data.user.user_id,account.id);

    const invalidNonce=await makeToken("wrong-nonce");
    const nonceAgain=await call(env,"/api/auth/google/nonce",{ip:"203.0.113.91"});
    const badCookie=(nonceAgain.headers.get("set-cookie")||"").match(/wt_google_nonce=([^;]+)/)?.[1];
    const rejected=await call(env,"/api/auth/google",{
      method:"POST",body:{credential:invalidNonce},cookie:"wt_google_nonce="+badCookie,ip:"203.0.113.91"
    });
    assert.equal(rejected.status,401,"Google tokens with the wrong nonce must be rejected");
  }finally{
    globalThis.fetch=originalFetch;
    close();
  }
});

test("service worker endpoint serves persistent notification handling on mobile",async()=>{
  const {env,close}=environment();
  try{
    const response=await worker.fetch(new Request("https://watch-together.test/sw.js"),env);
    assert.equal(response.status,200);
    assert.match(response.headers.get("content-type")||"",/javascript/i);
    assert.equal(response.headers.get("service-worker-allowed"),"/");
    const source=await response.text();
    assert.match(source,/notificationclick/);
    assert.match(source,/showNotification/);
    assert.match(source,/addEventListener\("push"/);
  }finally{close()}
});


test("two accounts exchange RTC offers, answers and candidates without losing a signal sent during join",async()=>{
  const {env,close,sqlite}=environment();
  try{
    const host=await register(env,"rtc-host");
    const guest=await register(env,"rtc-guest");
    const created=await call(env,"/api/rooms",{
      method:"POST",token:host.token,
      body:{title:"RTC signaling integration",videoUrl:"https://youtu.be/jNQXAC9IVRw",visibility:"public"}
    });
    assert.equal(created.status,201,JSON.stringify(created.data));
    const roomId=created.data.room.id;
    const earlyOffer={
      type:"description",
      description:{type:"offer",sdp:"v=0\\r\\no=- 0 0 IN IP4 127.0.0.1\\r\\ns=-\\r\\nt=0 0\\r\\n"}
    };

    // Simulate the already-connected host reacting immediately to member.joined.
    // This callback runs after the join route has captured its cursor.
    env.ROOM_HUB={
      idFromName:id=>id,
      get:()=>({
        fetch:async(_url,options)=>{
          const event=JSON.parse(options.body||"{}");
          if(event.eventType==="member.joined"&&event.payload?.userId===guest.id){
            sqlite.prepare("INSERT INTO room_rtc_signals(room_id,from_user_id,to_user_id,signal_type,payload) VALUES(?,?,?,?,?)")
              .run(roomId,host.id,guest.id,"description",JSON.stringify(earlyOffer));
          }
          return new Response("{}",{status:200});
        }
      })
    };

    const joined=await call(env,`/api/rooms/${roomId}`,{token:guest.token});
    assert.equal(joined.status,200,JSON.stringify(joined.data));
    assert.equal(joined.data.rtcSignalCursor,0,"new member cursor must be captured before the host is notified");

    const guestOfferPoll=await call(env,`/api/rooms/${roomId}/rtc-signals?after=${joined.data.rtcSignalCursor}`,{token:guest.token});
    assert.equal(guestOfferPoll.status,200,JSON.stringify(guestOfferPoll.data));
    assert.equal(guestOfferPoll.data.signals.length,1,"offer sent during the join notification must not be skipped");
    assert.equal(guestOfferPoll.data.signals[0].fromUserId,host.id);
    assert.deepEqual(guestOfferPoll.data.signals[0].signal,earlyOffer);

    const answer={
      type:"description",
      description:{type:"answer",sdp:"v=0\\r\\no=- 1 1 IN IP4 127.0.0.1\\r\\ns=-\\r\\nt=0 0\\r\\n"}
    };
    const sentAnswer=await call(env,`/api/rooms/${roomId}/rtc-signals`,{
      method:"POST",token:guest.token,body:{toUserId:host.id,signal:answer}
    });
    assert.equal(sentAnswer.status,200,JSON.stringify(sentAnswer.data));
    const hostAnswerPoll=await call(env,`/api/rooms/${roomId}/rtc-signals?after=0`,{token:host.token});
    assert.equal(hostAnswerPoll.status,200);
    assert.equal(hostAnswerPoll.data.signals.length,1);
    assert.equal(hostAnswerPoll.data.signals[0].fromUserId,guest.id);
    assert.deepEqual(hostAnswerPoll.data.signals[0].signal,answer);

    const candidate={
      type:"candidate",
      candidate:{candidate:"candidate:1 1 UDP 2122260223 192.0.2.1 50000 typ host",sdpMid:"0",sdpMLineIndex:0}
    };
    const sentCandidate=await call(env,`/api/rooms/${roomId}/rtc-signals`,{
      method:"POST",token:host.token,body:{toUserId:guest.id,signal:candidate}
    });
    assert.equal(sentCandidate.status,200,JSON.stringify(sentCandidate.data));
    const guestCandidatePoll=await call(env,`/api/rooms/${roomId}/rtc-signals?after=${guestOfferPoll.data.cursor}`,{token:guest.token});
    assert.equal(guestCandidatePoll.status,200);
    assert.equal(guestCandidatePoll.data.signals.length,1);
    assert.deepEqual(guestCandidatePoll.data.signals[0].signal,candidate);

    const renegotiate={type:"renegotiate"};
    const sentRenegotiate=await call(env,`/api/rooms/${roomId}/rtc-signals`,{
      method:"POST",token:guest.token,body:{toUserId:host.id,signal:renegotiate}
    });
    assert.equal(sentRenegotiate.status,200,JSON.stringify(sentRenegotiate.data));
    const hostRenegotiatePoll=await call(env,`/api/rooms/${roomId}/rtc-signals?after=${guestCandidatePoll.data.cursor}`,{token:host.token});
    assert.equal(hostRenegotiatePoll.status,200);
    assert.equal(hostRenegotiatePoll.data.signals.length,1);
    assert.equal(hostRenegotiatePoll.data.signals[0].fromUserId,guest.id);
    assert.deepEqual(hostRenegotiatePoll.data.signals[0].signal,renegotiate);
  }finally{close()}
});


test("public-room RTC cursor is captured before membership becomes visible to polling peers",async()=>{
  const {env,close,sqlite}=environment();
  try{
    const host=await register(env,"rtc-poll-host");
    const guest=await register(env,"rtc-poll-guest");
    const created=await call(env,"/api/rooms",{
      method:"POST",token:host.token,
      body:{title:"RTC cursor polling race",videoUrl:"https://youtu.be/jNQXAC9IVRw",visibility:"public"}
    });
    assert.equal(created.status,201,JSON.stringify(created.data));
    const roomId=created.data.room.id;
    const offer={type:"description",description:{type:"offer",sdp:"v=0\\r\\no=- poll-race\\r\\ns=-\\r\\nt=0 0\\r\\n"}};
    const originalPrepare=env.DB.prepare.bind(env.DB);
    let signalInjected=false;
    env.DB.prepare=(sql)=>{
      const prepared=originalPrepare(sql);
      if(!String(sql).includes("INSERT INTO room_members(room_id,user_id,role) VALUES(?,?,'viewer')"))return prepared;
      return {
        bind(...params){
          const bound=prepared.bind(...params);
          return {
            first:()=>bound.first(),
            all:()=>bound.all(),
            run:async()=>{
              const result=await bound.run();
              if(!signalInjected&&params[0]===roomId&&params[1]===guest.id){
                signalInjected=true;
                // Model a host's 5-second member poll observing the new row
                // before the joining request captures its signaling cursor.
                sqlite.prepare("INSERT INTO room_rtc_signals(room_id,from_user_id,to_user_id,signal_type,payload) VALUES(?,?,?,?,?)")
                  .run(roomId,host.id,guest.id,"description",JSON.stringify(offer));
              }
              return result;
            }
          };
        }
      };
    };

    const joined=await call(env,`/api/rooms/${roomId}`,{token:guest.token});
    assert.equal(joined.status,200,JSON.stringify(joined.data));
    assert.equal(signalInjected,true,"the simulated polling peer should send an offer after membership is visible");
    assert.equal(joined.data.rtcSignalCursor,0,"cursor must be captured before membership is written");

    const received=await call(env,`/api/rooms/${roomId}/rtc-signals?after=${joined.data.rtcSignalCursor}`,{token:guest.token});
    assert.equal(received.status,200,JSON.stringify(received.data));
    assert.equal(received.data.signals.length,1,"the new member must receive the offer created during the join race");
    assert.deepEqual(received.data.signals[0].signal,offer);
  }finally{close()}
});


test("private-room RTC cursor is captured before membership becomes visible to polling peers",async()=>{
  const {env,close,sqlite}=environment();
  try{
    const host=await register(env,"rtc-private-host");
    const guest=await register(env,"rtc-private-guest");
    const created=await call(env,"/api/rooms",{
      method:"POST",token:host.token,
      body:{title:"Private RTC cursor race",videoUrl:"https://youtu.be/jNQXAC9IVRw",visibility:"private"}
    });
    assert.equal(created.status,201,JSON.stringify(created.data));
    assert.ok(created.data.inviteToken);
    const roomId=created.data.room.id;
    const offer={type:"description",description:{type:"offer",sdp:"v=0\\r\\no=- private-poll-race\\r\\ns=-\\r\\nt=0 0\\r\\n"}};
    const originalPrepare=env.DB.prepare.bind(env.DB);
    let signalInjected=false;
    env.DB.prepare=(sql)=>{
      const prepared=originalPrepare(sql);
      if(!String(sql).includes("INSERT INTO room_members(room_id,user_id,role) VALUES(?,?,'viewer')"))return prepared;
      return {
        bind(...params){
          const bound=prepared.bind(...params);
          return {
            first:()=>bound.first(),
            all:()=>bound.all(),
            run:async()=>{
              const result=await bound.run();
              if(!signalInjected&&params[0]===roomId&&params[1]===guest.id){
                signalInjected=true;
                sqlite.prepare("INSERT INTO room_rtc_signals(room_id,from_user_id,to_user_id,signal_type,payload) VALUES(?,?,?,?,?)")
                  .run(roomId,host.id,guest.id,"description",JSON.stringify(offer));
              }
              return result;
            }
          };
        }
      };
    };

    const joined=await call(env,`/api/rooms/${roomId}/join`,{
      method:"POST",token:guest.token,body:{inviteToken:created.data.inviteToken}
    });
    assert.equal(joined.status,200,JSON.stringify(joined.data));
    assert.equal(signalInjected,true,"the simulated polling peer should send an offer after membership is visible");
    assert.equal(joined.data.rtcSignalCursor,0,"private join cursor must be captured before membership is written");

    const received=await call(env,`/api/rooms/${roomId}/rtc-signals?after=${joined.data.rtcSignalCursor}`,{token:guest.token});
    assert.equal(received.status,200,JSON.stringify(received.data));
    assert.equal(received.data.signals.length,1,"the private-room guest must receive the offer created during the join race");
    assert.deepEqual(received.data.signals[0].signal,offer);
  }finally{close()}
});
