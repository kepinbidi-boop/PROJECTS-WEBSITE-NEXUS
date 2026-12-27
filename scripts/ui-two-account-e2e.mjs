import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { mkdir, writeFile, unlink } from "node:fs/promises";
import { chromium } from "playwright";

const baseUrl=(process.env.WATCH_TOGETHER_BASE_URL||"http://127.0.0.1:5173").replace(/\/+$/,"");
const nonce=randomBytes(4).toString("hex");
const password="WatchTogether-Browser-E2E!2026";
const browserPages=[];
const browserContexts=[];
let browser;
let fakeAudioPath="";

function makeFakeAudioWav(sampleRate=48000,durationSeconds=8){
  const sampleCount=sampleRate*durationSeconds;
  const dataBytes=sampleCount*2;
  const wav=Buffer.alloc(44+dataBytes);
  wav.write("RIFF",0);wav.writeUInt32LE(36+dataBytes,4);wav.write("WAVE",8);
  wav.write("fmt ",12);wav.writeUInt32LE(16,16);wav.writeUInt16LE(1,20);
  wav.writeUInt16LE(1,22);wav.writeUInt32LE(sampleRate,24);
  wav.writeUInt32LE(sampleRate*2,28);wav.writeUInt16LE(2,32);
  wav.writeUInt16LE(16,34);wav.write("data",36);wav.writeUInt32LE(dataBytes,40);
  for(let i=0;i<sampleCount;i++){
    const sample=Math.sin(2*Math.PI*440*i/sampleRate)*0.22;
    wav.writeInt16LE(Math.round(sample*32767),44+i*2);
  }
  return wav;
}

async function api(path,{method="GET",token,body}={}){
  const headers={"content-type":"application/json"};
  if(token)headers.authorization="Bearer "+token;
  const response=await fetch(baseUrl+path,{
    method,headers,
    body:body===undefined?undefined:JSON.stringify(body),
    signal:AbortSignal.timeout(15000)
  });
  const data=await response.json().catch(()=>({}));
  if(!response.ok)throw new Error(`${method} ${path}: HTTP ${response.status} ${data.error||response.statusText}`);
  return data;
}

async function newPage(role,viewport){
  const context=await browser.newContext({
    viewport,
    isMobile:viewport.width<=500,
    hasTouch:viewport.width<=500,
    deviceScaleFactor:viewport.width<=500?2:1
  });
  browserContexts.push(context);
  await context.grantPermissions(["microphone"],{origin:baseUrl});
  const page=await context.newPage();
  browserPages.push(page);
  page.on("pageerror",error=>console.error("BROWSER_PAGE_ERROR",role,error.message));
  page.on("console",message=>{
    if(message.type()==="error")console.error("BROWSER_CONSOLE_ERROR",role,message.text());
  });
  return page;
}

async function registerThroughUI(page,role){
  const email=`wt-ui-${role}-${nonce}@example.invalid`;
  const username=`wtui${role}${nonce}`.replace(/[^a-zA-Z0-9_]/g,"").slice(0,24);
  await page.goto(baseUrl,{waitUntil:"domcontentloaded",timeout:20000});
  await page.locator("#auth").waitFor({state:"visible",timeout:15000});
  await page.locator("#tabRegister").click();
  await page.locator('[name="displayName"]').fill(`Browser ${role}`);
  await page.locator('[name="username"]').fill(username);
  await page.locator('[name="email"]').fill(email);
  await page.locator('[name="password"]').fill(password);
  await page.locator('#authForm button[type="submit"]').click();
  await page.waitForFunction(()=>!!document.querySelector("#sideTag")?.textContent?.trim()&&document.querySelector("#sideTag").textContent.trim()!=="Belum masuk",{timeout:20000});
  await page.locator("#auth.hidden").waitFor({state:"attached",timeout:10000});
  const token=await page.evaluate(()=>sessionStorage.getItem("wt_token"));
  assert.ok(token,"UI registration must store the session token in sessionStorage");
  const me=await api("/api/me",{token});
  assert.equal(me.user.username,username);
  console.log(`PASS  ${role} account registered through UI`);
  return {email,username,token,id:me.user.user_id,profile:me.user};
}

async function navigate(page,screen,{mobile=false}={}){
  if(mobile){
    await page.locator("#mobileMenu").click();
    await page.locator("#sidebar.open").waitFor({state:"attached",timeout:5000});
    await page.waitForFunction(()=>{
      const sidebar=document.querySelector("#sidebar.open");
      if(!sidebar)return false;
      const rect=sidebar.getBoundingClientRect();
      return rect.left>=-1 && rect.right>0;
    },null,{timeout:5000});
  }
  await page.locator(`[data-screen="${screen}"]`).click({force:mobile});
  if(mobile)await page.locator("#sidebar.open").waitFor({state:"detached",timeout:5000});
}

async function addFriendThroughUI(hostPage,guestPage,host,guest){
  await navigate(hostPage,"friends");
  await hostPage.locator("#friendTag").waitFor({state:"visible"});
  await hostPage.locator("#friendTag").fill(guest.profile.friend_tag);
  await hostPage.locator("#findFriend").click();
  await hostPage.locator("#searchResult [data-add]").waitFor({state:"visible",timeout:10000});
  await hostPage.locator("#searchResult [data-add]").click();

  await navigate(guestPage,"friends",{mobile:true});
  await guestPage.locator("#requests [data-accept]").waitFor({state:"visible",timeout:10000});
  await guestPage.locator("#requests [data-accept]").click();
  await guestPage.waitForTimeout(300);

  await hostPage.reload({waitUntil:"domcontentloaded"});
  await hostPage.locator("#auth").waitFor({state:"hidden",timeout:15000});
  await navigate(hostPage,"messages");
  await hostPage.locator(`.dm-friend[data-peer="${guest.id}"]`).waitFor({state:"visible",timeout:15000});

  await guestPage.reload({waitUntil:"domcontentloaded"});
  await guestPage.locator("#auth").waitFor({state:"hidden",timeout:15000});
  await navigate(guestPage,"messages",{mobile:true});
  await guestPage.locator(`.dm-friend[data-peer="${host.id}"]`).waitFor({state:"visible",timeout:15000});
  console.log("PASS  friend request and acceptance completed through two separate browser sessions");
}

async function testDmFlow(hostPage,guestPage,host,guest){
  const messageText=`browser-e2e-nobar-${nonce}`;
  await hostPage.locator(`.dm-friend[data-peer="${guest.id}"]`).click();
  await hostPage.locator("#dmInput").waitFor({state:"visible"});
  await hostPage.locator("#dmInput").fill(messageText);
  await hostPage.locator("#dmSend").click();
  await hostPage.locator(`.dm-bubble-text:has-text("${messageText}")`).waitFor({state:"visible",timeout:12000});
  const messageId=await hostPage.locator(`.dm-bubble:has(.dm-bubble-text:has-text("${messageText}"))`).getAttribute("data-message-id");
  assert.ok(messageId,"sent DM should render with a stable message ID");

  await guestPage.locator(`.dm-friend[data-peer="${host.id}"]`).click();
  await guestPage.locator(`.dm-bubble-text:has-text("${messageText}")`).waitFor({state:"visible",timeout:15000});
  console.log("PASS  DM sent from one browser and received in the other");

  await guestPage.locator("#dmSearchToggle").click();
  await guestPage.locator("#dmMessageSearch").fill("browser-e2e-nobar");
  await guestPage.locator('#dmSearchForm button[type="submit"]').click();
  await guestPage.locator("[data-dm-search-result]").first().waitFor({state:"visible",timeout:10000});
  await guestPage.locator("[data-dm-search-result]").first().click();
  await guestPage.locator(`.dm-bubble[data-message-id="${messageId}"].dm-search-hit`).waitFor({state:"visible",timeout:10000});
  console.log("PASS  DM search opens the matching older-message window");

  const target=guestPage.locator(`.dm-bubble[data-message-id="${messageId}"]`);
  await target.locator("[data-reaction-toggle]").click();
  await target.locator('.dm-reaction-picker button[data-react-emoji="❤️"]').click();
  await target.locator('.dm-reaction[data-react-emoji="❤️"]').waitFor({state:"visible",timeout:10000});
  const count=(await target.locator('.dm-reaction[data-react-emoji="❤️"] small').textContent())?.trim();
  assert.equal(count,"1");
  console.log("PASS  emoji reaction is sent, persisted and rendered in the receiving browser");

  await guestPage.locator("#dmThemeToggle").click();
  await guestPage.locator('[data-chat-theme="sage"]').click();
  const dmTheme=await guestPage.evaluate(()=>getComputedStyle(document.documentElement).getPropertyValue("--chat-self-bg").trim());
  assert.equal(dmTheme,"#c9ddc9","private chat should apply the selected custom bubble palette");
  await guestPage.locator("#closeChatThemeBottom").click();
  assert.equal(await guestPage.evaluate(()=>localStorage.getItem("wt_chat_theme")),"sage");
  console.log("PASS  private DM bubble theme changes and persists locally");
}

async function testRoomVoice(hostPage,guestPage){
  for(const [role,page] of [["desktop host",hostPage],["mobile guest",guestPage]]){
    await page.locator("#roomMicToggle").waitFor({state:"visible",timeout:10000});
    const permission=await page.evaluate(async()=>{
      try{return (await navigator.permissions.query({name:"microphone"})).state}
      catch{return "unavailable"}
    });
    if(role==="mobile guest")await page.locator("#roomMicToggle").tap();
    else await page.locator("#roomMicToggle").click();
    await page.waitForFunction(()=>{
      const toast=document.querySelector("#toast");
      return typeof S!=="undefined"&&(S.audioMicOn||!!toast&&!toast.classList.contains("hidden"));
    },null,{timeout:6000}).catch(()=>{});
    const micState=await page.evaluate(()=>{
      const toast=document.querySelector("#toast");
      return {
        audioMicOn:!!S.audioMicOn,
        audioListen:!!S.audioListen,
        secureContext:isSecureContext,
        hasGetUserMedia:!!navigator.mediaDevices?.getUserMedia,
        micPermission:document.permissionsState||null,
        micButton:document.querySelector("#roomMicToggle")?.textContent?.trim(),
        toast:toast&&!toast.classList.contains("hidden")?toast.textContent.trim():"",
        audioStatus:document.querySelector("#roomAudioStatus")?.textContent?.trim()
      };
    });
    if(!micState.audioMicOn)throw new Error(role+" microphone activation failed; permission="+permission+"; diagnostic="+JSON.stringify(micState));
    if(role==="mobile guest")await page.locator("#roomListenToggle").tap();
    else await page.locator("#roomListenToggle").click();
    await page.waitForFunction(()=>typeof S!=="undefined"&&S.audioListen,{timeout:5000});
    console.log("PASS  "+role+" microphone and listening toggles activated; permission="+permission);
  }

  const assertVoice=async(page,role)=>{
    await page.waitForFunction(async()=>{
      if(typeof S==="undefined"||!S.audioMicOn||!S.audioListen)return false;
      const peers=[...S.audioPeers.values()];
      if(peers.length!==1)return false;
      const record=peers[0],pc=record.pc;
      if(pc.connectionState!=="connected"||pc.iceConnectionState!=="connected")return false;
      if(pc.signalingState!=="stable")return false;
      if((record.sentDescriptions||0)<2||(record.receivedDescriptions||0)<2)return false;
      const tracks=record.audio?.srcObject?.getAudioTracks?.()||[];
      if(!tracks.some(track=>track.readyState==="live"))return false;
      const stats=await pc.getStats();
      let sent=0,received=0;
      stats.forEach(item=>{
        if(item.type==="outbound-rtp"&&(item.kind==="audio"||item.mediaType==="audio"))sent+=Number(item.packetsSent||0);
        if(item.type==="inbound-rtp"&&(item.kind==="audio"||item.mediaType==="audio"))received+=Number(item.packetsReceived||0);
      });
      return sent>0&&received>0;
    },null,{timeout:45000,polling:500});

    const result=await page.evaluate(async()=>{
      return await Promise.all([...S.audioPeers.entries()].map(async([peerId,record])=>{
        const stats=await record.pc.getStats();
        let outboundPackets=0,inboundPackets=0,outboundBytes=0,inboundBytes=0;
        stats.forEach(item=>{
          if(item.type==="outbound-rtp"&&(item.kind==="audio"||item.mediaType==="audio")){
            outboundPackets+=Number(item.packetsSent||0);outboundBytes+=Number(item.bytesSent||0);
          }
          if(item.type==="inbound-rtp"&&(item.kind==="audio"||item.mediaType==="audio")){
            inboundPackets+=Number(item.packetsReceived||0);inboundBytes+=Number(item.bytesReceived||0);
          }
        });
        return {
          peerId,
          connectionState:record.pc.connectionState,
          iceConnectionState:record.pc.iceConnectionState,
          signalingState:record.pc.signalingState,
          sentDescriptions:record.sentDescriptions||0,
          receivedDescriptions:record.receivedDescriptions||0,
          sentCandidates:record.sentCandidates||0,
          receivedCandidates:record.receivedCandidates||0,
          remoteAudioTracks:record.audio?.srcObject?.getAudioTracks?.().map(track=>({readyState:track.readyState,muted:track.muted}))||[],
          senderTrack:record.transceiver?.sender?.track?{
            readyState:record.transceiver.sender.track.readyState,
            enabled:record.transceiver.sender.track.enabled,
            muted:record.transceiver.sender.track.muted,
            id:record.transceiver.sender.track.id
          }:null,
          transceiverDirection:record.transceiver?.direction||null,
          transceiverCurrentDirection:record.transceiver?.currentDirection||null,
          transceivers:record.pc.getTransceivers().map(t=>({
            mid:t.mid,direction:t.direction,currentDirection:t.currentDirection,
            senderTrackId:t.sender.track?.id||null,
            senderTrackReadyState:t.sender.track?.readyState||null,
            senderTrackEnabled:t.sender.track?.enabled??null,
            receiverTrackId:t.receiver.track?.id||null,
            receiverTrackReadyState:t.receiver.track?.readyState||null
          })),
          localMicTrackIds:typeof S!=="undefined"?(S.localAudioStream?.getAudioTracks?.()||[]).map(t=>({id:t.id,readyState:t.readyState,enabled:t.enabled})):[],
          localSdpAudioDirections:(record.pc.localDescription?.sdp.match(/^a=(sendrecv|sendonly|recvonly|inactive)$/gm)||[]),
          remoteSdpAudioDirections:(record.pc.remoteDescription?.sdp.match(/^a=(sendrecv|sendonly|recvonly|inactive)$/gm)||[]),
          outboundPackets,outboundBytes,inboundPackets,inboundBytes,
          rawAudioStats:[...stats.values()].filter(item=>item.type.includes("rtp")).map(item=>({
            id:item.id,type:item.type,kind:item.kind,mediaType:item.mediaType,
            packetsSent:item.packetsSent,packetsReceived:item.packetsReceived,
            bytesSent:item.bytesSent,bytesReceived:item.bytesReceived,
            trackIdentifier:item.trackIdentifier
          })),
          lastSignalError:record.lastSignalError||""
        };
      }));
    });
    assert.equal(result.length,1,role+" should have exactly one remote peer");
    const peer=result[0];
    console.log("VOICE_WEBRTC_STATS",role,JSON.stringify(peer));
    assert.equal(peer.connectionState,"connected",role+" peer connection");
    assert.equal(peer.iceConnectionState,"connected",role+" ICE connection");
    assert.ok(peer.remoteAudioTracks.some(track=>track.readyState==="live"),role+" remote audio track");
    assert.ok(peer.outboundPackets>0,role+" outbound RTP packets");
    assert.ok(peer.inboundPackets>0,role+" inbound RTP packets");
    console.log("PASS  "+role+" bidirectional WebRTC audio media",JSON.stringify(peer));
  };

  await Promise.all([
    assertVoice(hostPage,"desktop host"),
    assertVoice(guestPage,"mobile guest")
  ]);
}

async function testPublicRoomChat(hostPage,guestPage,host,guest){
  const title=`Local browser room ${nonce}`;
  await hostPage.locator("#topCreate").click();
  await hostPage.locator("#createForm").waitFor({state:"visible"});
  await hostPage.locator('#createForm [name="title"]').fill(title);
  await hostPage.locator('#createForm [name="videoUrl"]').fill("https://www.youtube.com/watch?v=jNQXAC9IVRw");
  await hostPage.locator('#createForm [name="videoKind"]').selectOption("video");
  await hostPage.locator('#createForm [name="visibility"]').selectOption("public");
  await hostPage.locator("#createForm button").first().click();
  await hostPage.locator("#roomForm").waitFor({state:"visible",timeout:15000});
  const roomId=await hostPage.evaluate(()=>S.room?.id||null);
  assert.ok(roomId,"room created through UI should have an active room ID");

  await guestPage.goto(`${baseUrl}/?room=${encodeURIComponent(roomId)}`,{waitUntil:"domcontentloaded",timeout:20000});
  await guestPage.locator("#roomForm").waitFor({state:"visible",timeout:15000});
  const room=await api(`/api/rooms/${encodeURIComponent(roomId)}`,{token:guest.token});
  assert.ok(room.members.some(member=>member.user_id===host.id),"host should be a room member");
  assert.ok(room.members.some(member=>member.user_id===guest.id),"mobile guest should auto-join the public room");

  const hostText=`host-room-message-${nonce}`;
  await hostPage.locator("#roomInput").fill(hostText);
  await hostPage.locator('#roomForm button[type="submit"]').click();
  await guestPage.locator(`#roomStream .msg-body p:has-text("${hostText}")`).waitFor({state:"visible",timeout:10000});

  const guestText=`guest-room-message-${nonce}`;
  await guestPage.locator("#roomInput").fill(guestText);
  await guestPage.locator('#roomForm button[type="submit"]').click();
  await hostPage.locator(`#roomStream .msg-body p:has-text("${guestText}")`).waitFor({state:"visible",timeout:10000});

  await hostPage.locator("#roomStickerToggle").click();
  await hostPage.locator("#roomStickerPanel").waitFor({state:"visible"});
  await hostPage.locator('[data-room-sticker="popcorn"]').click();
  await guestPage.locator('#roomStream .room-sticker-render:has-text("Siap nonton")').waitFor({state:"visible",timeout:10000});
  console.log("PASS  room sticker is sent by the host and rendered on the guest device");

  await guestPage.locator("#roomPromptToggle").click();
  await guestPage.locator('[data-room-prompt="0"]').click();
  const promptValue=await guestPage.locator("#roomInput").inputValue();
  assert.equal(promptValue,"Prediksi ending film ini dalam satu kalimat?");
  await guestPage.locator("#roomInput").fill("");

  await hostPage.locator("#roomThemeToggle").click();
  await hostPage.locator('[data-chat-theme="honey"]').click();
  const roomTheme=await hostPage.evaluate(()=>getComputedStyle(document.documentElement).getPropertyValue("--chat-self-bg").trim());
  assert.equal(roomTheme,"#f1d9a7","room chat should apply a custom bubble palette");
  await hostPage.locator("#closeChatThemeBottom").click();
  console.log("PASS  room icebreaker prompts and custom chat bubbles work");

  const mobileWidth=await guestPage.evaluate(()=>({viewport:innerWidth,document:document.documentElement.scrollWidth}));
  assert.ok(mobileWidth.document<=mobileWidth.viewport+1,`room page overflows on mobile: ${JSON.stringify(mobileWidth)}`);
  console.log("PASS  public room is created from UI and joined by the second browser");
  console.log("PASS  two-browser room chat delivers messages in both directions through Worker polling fallback");
  console.log("PASS  mobile room layout has no horizontal overflow",JSON.stringify(mobileWidth));
  await testRoomVoice(hostPage,guestPage);
  await api(`/api/rooms/${encodeURIComponent(roomId)}/close`,{method:"POST",token:host.token,body:{}});
}

async function verifyMobileLayout(page){
  const dimensions=await page.evaluate(()=>{
    const shell=document.querySelector(".dm-shell");
    return {
      viewport:window.innerWidth,
      documentWidth:document.documentElement.scrollWidth,
      bodyWidth:document.body.scrollWidth,
      shellWidth:shell?.getBoundingClientRect().width||0
    };
  });
  assert.ok(dimensions.documentWidth<=dimensions.viewport+1,`document overflows horizontally: ${JSON.stringify(dimensions)}`);
  assert.ok(dimensions.bodyWidth<=dimensions.viewport+1,`body overflows horizontally: ${JSON.stringify(dimensions)}`);
  assert.ok(dimensions.shellWidth<=dimensions.viewport+1,`DM shell overflows horizontally: ${JSON.stringify(dimensions)}`);
  console.log("PASS  mobile DM layout has no horizontal overflow",JSON.stringify(dimensions));
}

try{
  fakeAudioPath=`/tmp/watch-together-fake-audio-${nonce}.wav`;
  await writeFile(fakeAudioPath,makeFakeAudioWav());
  browser=await chromium.launch({headless:true,args:[
    "--no-sandbox",
    "--disable-dev-shm-usage",
    "--use-fake-device-for-media-stream",
    "--use-fake-ui-for-media-stream",
    "--use-file-for-fake-audio-capture="+fakeAudioPath,
    "--autoplay-policy=no-user-gesture-required"
  ]});
  const hostPage=await newPage("desktop-host",{width:1440,height:900});
  const guestPage=await newPage("mobile-guest",{width:390,height:844});

  const host=await registerThroughUI(hostPage,"host");
  const guest=await registerThroughUI(guestPage,"guest");
  const serviceWorker=await guestPage.evaluate(async()=>{
    const response=await fetch("/sw.js");
    const registration=await navigator.serviceWorker.register("/sw.js",{scope:"/"});
    await navigator.serviceWorker.ready;
    return {status:response.status,scope:registration.scope,active:!!registration.active,contentType:response.headers.get("content-type")};
  });
  assert.equal(serviceWorker.status,200);
  assert.equal(serviceWorker.active,true);
  assert.match(serviceWorker.contentType||"",/javascript/i);
  console.log("PASS  mobile browser registers the notification service worker",JSON.stringify(serviceWorker));
  await addFriendThroughUI(hostPage,guestPage,host,guest);
  await testDmFlow(hostPage,guestPage,host,guest);
  await verifyMobileLayout(guestPage);
  await testPublicRoomChat(hostPage,guestPage,host,guest);

  console.log("WATCH_TOGETHER_LOCAL_UI_E2E_RESULT PASS");
}catch(error){
  console.error("WATCH_TOGETHER_LOCAL_UI_E2E_RESULT FAIL",error);
  await mkdir("test-results",{recursive:true}).catch(()=>{});
  await Promise.all(browserPages.map((page,index)=>page.screenshot({
    path:`test-results/local-ui-browser-${index+1}.png`,
    fullPage:true
  }).catch(()=>{})));
  for(const [index,page] of browserPages.entries()){
    const diagnostics=await page.evaluate(async()=>({
      url:location.href,
      authVisible:!document.querySelector("#auth")?.classList.contains("hidden"),
      activeScreen:document.querySelector("[data-screen].active")?.dataset.screen||null,
      dmFriends:document.querySelectorAll(".dm-friend").length,
      dmBubbles:document.querySelectorAll(".dm-bubble").length,
      viewport:innerWidth,
      documentWidth:document.documentElement.scrollWidth,
      audioMicOn:typeof S!=="undefined"?!!S.audioMicOn:false,
      audioListen:typeof S!=="undefined"?!!S.audioListen:false,
      rtcSignalSent:typeof S!=="undefined"?(S.rtcSignalSent??null):null,
      rtcSignalReceived:typeof S!=="undefined"?(S.rtcSignalReceived??null):null,
      rtcSignalErrors:typeof S!=="undefined"?(S.rtcSignalErrors??null):null,
      rtcSignalCursor:typeof S!=="undefined"?(S.rtcSignalCursor??null):null,
      rtcSignalTrace:typeof S!=="undefined"?(S.rtcSignalTrace||[]).slice(-35):[],
      roomAudioStatus:document.querySelector("#roomAudioStatus")?.textContent||"",
      roomAudioConnection:document.querySelector("#roomAudioConnection")?.textContent||"",
      micButton:document.querySelector("#roomMicToggle")?.textContent||"",
      listenButton:document.querySelector("#roomListenToggle")?.textContent||"",
      toast:document.querySelector("#toast")?.textContent||"",
      micPermission:await navigator.permissions?.query?.({name:"microphone"}).then(result=>result.state).catch(()=> "unavailable"),
      peers:[...(typeof S!=="undefined"?S.audioPeers.values():[])].map(record=>({
        connectionState:record.pc?.connectionState,
        iceConnectionState:record.pc?.iceConnectionState,
        signalingState:record.pc?.signalingState,
        sentDescriptions:record.sentDescriptions,
        receivedDescriptions:record.receivedDescriptions,
        sentCandidates:record.sentCandidates,
        receivedCandidates:record.receivedCandidates,
        lastSignalError:record.lastSignalError,
        transceivers:record.pc?.getTransceivers?.().map(t=>({
          mid:t.mid,direction:t.direction,currentDirection:t.currentDirection,
          senderTrackId:t.sender.track?.id||null,
          senderTrackReadyState:t.sender.track?.readyState||null,
          senderTrackEnabled:t.sender.track?.enabled??null,
          receiverTrackId:t.receiver.track?.id||null,
          receiverTrackReadyState:t.receiver.track?.readyState||null
        }))||[]
      }))
    })).catch(e=>({error:e.message}));
    console.error("LOCAL_UI_DIAGNOSTICS",index+1,JSON.stringify(diagnostics));
  }
  process.exitCode=1;
}finally{
  await Promise.allSettled(browserContexts.map(context=>context.close()));
  await browser?.close();
  if(fakeAudioPath)await unlink(fakeAudioPath).catch(()=>{});
}
