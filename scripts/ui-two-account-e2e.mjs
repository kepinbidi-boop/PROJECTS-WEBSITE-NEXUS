import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const baseUrl=(process.env.WATCH_TOGETHER_BASE_URL||"http://127.0.0.1:5173").replace(/\/+$/,"");
const nonce=randomBytes(4).toString("hex");
const password="WatchTogether-Browser-E2E!2026";
const browserPages=[];
const browserContexts=[];
let browser;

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
  const page=await context.newPage();
  browserPages.push(page);
  page.on("pageerror",error=>console.error("BROWSER_PAGE_ERROR",role,error.message));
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
  browser=await chromium.launch({headless:true,args:["--no-sandbox","--disable-dev-shm-usage"]});
  const hostPage=await newPage("desktop-host",{width:1440,height:900});
  const guestPage=await newPage("mobile-guest",{width:390,height:844});

  const host=await registerThroughUI(hostPage,"host");
  const guest=await registerThroughUI(guestPage,"guest");
  await addFriendThroughUI(hostPage,guestPage,host,guest);
  await testDmFlow(hostPage,guestPage,host,guest);
  await verifyMobileLayout(guestPage);

  console.log("WATCH_TOGETHER_LOCAL_UI_E2E_RESULT PASS");
}catch(error){
  console.error("WATCH_TOGETHER_LOCAL_UI_E2E_RESULT FAIL",error);
  await mkdir("test-results",{recursive:true}).catch(()=>{});
  await Promise.all(browserPages.map((page,index)=>page.screenshot({
    path:`test-results/local-ui-browser-${index+1}.png`,
    fullPage:true
  }).catch(()=>{})));
  for(const [index,page] of browserPages.entries()){
    const diagnostics=await page.evaluate(()=>({
      url:location.href,
      authVisible:!document.querySelector("#auth")?.classList.contains("hidden"),
      activeScreen:document.querySelector("[data-screen].active")?.dataset.screen||null,
      dmFriends:document.querySelectorAll(".dm-friend").length,
      dmBubbles:document.querySelectorAll(".dm-bubble").length,
      viewport:innerWidth,
      documentWidth:document.documentElement.scrollWidth
    })).catch(e=>({error:e.message}));
    console.error("LOCAL_UI_DIAGNOSTICS",index+1,JSON.stringify(diagnostics));
  }
  process.exitCode=1;
}finally{
  await Promise.allSettled(browserContexts.map(context=>context.close()));
  await browser?.close();
}
