import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";

const baseUrl=(process.env.WATCH_TOGETHER_BASE_URL||"https://watch-together-api.nexus-tav-online.workers.dev").replace(/\/+$/,"");
const nonce=randomBytes(4).toString("hex");
const password="WT-Room-Invite-E2E-2026!";
const createdUsers=[];
const createdRooms=[];
async function api(path,{method="GET",token,body,expectedStatus}={}){
  const headers={"content-type":"application/json"};
  if(token)headers.authorization=`Bearer ${token}`;
  const r=await fetch(baseUrl+path,{method,headers,body:body===undefined?undefined:JSON.stringify(body),signal:AbortSignal.timeout(20000)});
  const data=await r.json().catch(()=>({}));
  if(expectedStatus!==undefined&&r.status!==expectedStatus)throw new Error(`${method} ${path}: expected HTTP ${expectedStatus}, received ${r.status}: ${data.error||r.statusText}`);
  if(expectedStatus===undefined&&!r.ok)throw new Error(`${method} ${path}: HTTP ${r.status}: ${data.error||r.statusText}`);
  return {status:r.status,data};
}
async function register(role){
  const email=`wt-invite-${role}-${nonce}@example.invalid`;
  const username=`wti${role}${nonce}`;
  const {data}=await api("/api/auth/register",{method:"POST",body:{email,username,displayName:`WT Invite ${role}`,password},expectedStatus:201});
  const account={id:data.user.user_id,email,username,friendTag:data.user.friend_tag,token:data.token};
  createdUsers.push(account);
  return account;
}
async function createRoom(host,title){
  const {data}=await api("/api/rooms",{method:"POST",token:host.token,body:{title,videoUrl:"https://www.youtube.com/watch?v=jNQXAC9IVRw",visibility:"private"},expectedStatus:201});
  createdRooms.push(data.room.id);
  return data.room;
}
try{
  const host=await register("host");
  const guest=await register("guest");
  const guestFriend=await register("guestfriend");
  await api("/api/presence/heartbeat",{method:"POST",token:host.token,body:{}});
  await api("/api/presence/heartbeat",{method:"POST",token:guest.token,body:{}});
  await api("/api/presence/heartbeat",{method:"POST",token:guestFriend.token,body:{}});

  const friendRequest=await api("/api/friend-requests",{method:"POST",token:host.token,body:{friendTag:guest.friendTag},expectedStatus:201});
  const inbox=await api("/api/friend-requests",{token:guest.token});
  const request=inbox.data.requests.find(x=>x.user_id===host.id);
  assert.ok(request,"guest should receive the host's friend request");
  await api(`/api/friend-requests/${request.id}/accept`,{method:"POST",token:guest.token,body:{},expectedStatus:200});
  console.log("PASS  host and invited guest became friends");

  const onlineFriends=await api("/api/friends",{token:host.token});
  const liveFriend=onlineFriends.data.friends.find(x=>x.user_id===guest.id);
  assert.equal(liveFriend?.presence,"online");
  assert.equal(Number(liveFriend?.is_online),1);
  console.log("PASS  heartbeat makes the guest visible as online");

  await api("/api/profile",{method:"PATCH",token:guest.token,body:{presence:"offline"},expectedStatus:200});
  const offline=await api("/api/room-invites",{method:"POST",token:host.token,body:{roomId:(await createRoom(host,"Offline invite check")).id,inviteeId:guest.id},expectedStatus:409});
  assert.match(offline.data.error,/tidak online/i);
  console.log("PASS  host cannot invite a friend marked offline");

  await api("/api/profile",{method:"PATCH",token:guest.token,body:{presence:"online"},expectedStatus:200});
  await api("/api/presence/heartbeat",{method:"POST",token:guest.token,body:{}});

  const declineRoom=await createRoom(host,"Decline invite test");
  const declineInvite=await api("/api/room-invites",{method:"POST",token:host.token,body:{roomId:declineRoom.id,inviteeId:guest.id},expectedStatus:201});
  const duplicate=await api("/api/room-invites",{method:"POST",token:host.token,body:{roomId:declineRoom.id,inviteeId:guest.id},expectedStatus:200});
  assert.equal(duplicate.data.alreadyPending,true);
  const incoming=await api("/api/room-invites",{token:guest.token});
  const declineCard=incoming.data.invites.find(x=>x.id===declineInvite.data.inviteId);
  assert.ok(declineCard,"guest should receive an in-app room invite");
  await api(`/api/room-invites/${declineCard.id}/respond`,{method:"POST",token:guest.token,body:{action:"decline"},expectedStatus:200});
  const declined=await api("/api/room-invites/outgoing?roomId="+encodeURIComponent(declineRoom.id),{token:host.token});
  assert.equal(declined.data.invites.find(x=>x.invitee_id===guest.id)?.status,"declined");
  console.log("PASS  in-app invite appears and decline status returns to host");

  const acceptRoom=await createRoom(host,"Accept invite test");
  const acceptInvite=await api("/api/room-invites",{method:"POST",token:host.token,body:{roomId:acceptRoom.id,inviteeId:guest.id},expectedStatus:201});
  const inviteInbox=await api("/api/room-invites",{token:guest.token});
  const acceptCard=inviteInbox.data.invites.find(x=>x.id===acceptInvite.data.inviteId);
  assert.ok(acceptCard,"accepted room should be present in the invite inbox");
  const accepted=await api(`/api/room-invites/${acceptCard.id}/respond`,{method:"POST",token:guest.token,body:{action:"accept"},expectedStatus:200});
  assert.equal(accepted.data.roomId,acceptRoom.id);
  const guestRoom=await api(`/api/rooms/${acceptRoom.id}`,{token:guest.token,expectedStatus:200});
  assert.equal(guestRoom.data.room.id,acceptRoom.id);
  assert.ok(guestRoom.data.members.some(x=>x.user_id===guest.id));
  const acceptedOutgoing=await api("/api/room-invites/outgoing?roomId="+encodeURIComponent(acceptRoom.id),{token:host.token});
  assert.equal(acceptedOutgoing.data.invites.find(x=>x.invitee_id===guest.id)?.status,"accepted");
  console.log("PASS  accept invitation joins private room without opening a share link");

  // The accepted guest is not the owner. They can invite their own friend, who is not the host's friend.
  const guestFriendRequest=await api("/api/friend-requests",{method:"POST",token:guest.token,body:{friendTag:guestFriend.friendTag},expectedStatus:201});
  const guestFriendInbox=await api("/api/friend-requests",{token:guestFriend.token});
  const guestFriendPending=guestFriendInbox.data.requests.find(x=>x.user_id===guest.id);
  assert.ok(guestFriendPending,"third account should receive the guest's friend request");
  await api(`/api/friend-requests/${guestFriendPending.id}/accept`,{method:"POST",token:guestFriend.token,body:{},expectedStatus:200});
  await api("/api/presence/heartbeat",{method:"POST",token:guestFriend.token,body:{}});
  const hostFriendList=await api("/api/friends",{token:host.token});
  assert.ok(!hostFriendList.data.friends.some(x=>x.user_id===guestFriend.id),"third account must not be a friend of the host");
  await api("/api/room-invites",{method:"POST",token:host.token,body:{roomId:acceptRoom.id,inviteeId:guestFriend.id},expectedStatus:403});
  console.log("PASS  host cannot invite a user who is not their friend");

  const memberInvite=await api("/api/room-invites",{method:"POST",token:guest.token,body:{roomId:acceptRoom.id,inviteeId:guestFriend.id},expectedStatus:201});
  const memberOutbox=await api("/api/room-invites/outgoing?roomId="+encodeURIComponent(acceptRoom.id),{token:guest.token});
  assert.equal(memberOutbox.data.invites.find(x=>x.invitee_id===guestFriend.id)?.status,"pending");
  const hostOutbox=await api("/api/room-invites/outgoing?roomId="+encodeURIComponent(acceptRoom.id),{token:host.token});
  assert.ok(!hostOutbox.data.invites.some(x=>x.invitee_id===guestFriend.id),"host must only see their own sent invitations");
  const thirdInbox=await api("/api/room-invites",{token:guestFriend.token});
  const memberInviteCard=thirdInbox.data.invites.find(x=>x.id===memberInvite.data.inviteId);
  assert.ok(memberInviteCard,"third account must receive the non-host member's room invitation");
  assert.equal(memberInviteCard.inviter_id,guest.id);
  const thirdAccepted=await api(`/api/room-invites/${memberInviteCard.id}/respond`,{method:"POST",token:guestFriend.token,body:{action:"accept"},expectedStatus:200});
  assert.equal(thirdAccepted.data.roomId,acceptRoom.id);
  const thirdRoom=await api(`/api/rooms/${acceptRoom.id}`,{token:guestFriend.token,expectedStatus:200});
  assert.ok(thirdRoom.data.members.some(x=>x.user_id===guestFriend.id));
  console.log("PASS  non-host room member invites their own friend directly into the private room");

  console.log("ROOM_INVITE_E2E_RESULT PASS");
}catch(error){
  console.error("ROOM_INVITE_E2E_RESULT FAIL",error);
  process.exitCode=1;
}finally{
  console.log("ROOM_INVITE_E2E_CLEANUP "+JSON.stringify({userIds:createdUsers.map(x=>x.id),emails:createdUsers.map(x=>x.email),roomIds:createdRooms,nonce}));
  for(const account of createdUsers){
    await api("/api/auth/logout",{method:"POST",token:account.token,body:{}}).catch(()=>{});
  }
}
