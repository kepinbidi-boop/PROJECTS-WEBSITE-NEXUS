import test from "node:test";
import assert from "node:assert/strict";
import { generateKeyPairSync, sign as signBytes } from "node:crypto";
import worker from "../apps/api/src/index.js";
import { createInMemoryD1 } from "./helpers/in-memory-d1.mjs";

const CLIENT_ID="watch-together-test.apps.googleusercontent.com";
const NOW=()=>Math.floor(Date.now()/1000);

function environment(){
  const local=createInMemoryD1();
  return {env:{DB:local.DB,GOOGLE_CLIENT_ID:CLIENT_ID},sqlite:local.sqlite,close:()=>local.DB.close()};
}
async function call(env,path,{method="GET",body,cookie,token}={}){
  const headers={};
  if(body!==undefined)headers["content-type"]="application/json";
  if(cookie)headers.Cookie=cookie;
  if(token)headers.Authorization="Bearer "+token;
  const response=await worker.fetch(new Request("https://watch-together.test"+path,{
    method,headers,body:body===undefined?undefined:JSON.stringify(body)
  }),env);
  const data=await response.json().catch(()=>({}));
  return {response,data};
}
function makeCredential(privateKey,claims,header={kid:"test-google-key",alg:"RS256",typ:"JWT"}){
  const part=value=>Buffer.from(JSON.stringify(value)).toString("base64url");
  const signingInput=part(header)+"."+part(claims);
  const signature=signBytes("RSA-SHA256",Buffer.from(signingInput),privateKey).toString("base64url");
  return signingInput+"."+signature;
}
async function register(env){
  const suffix=Math.random().toString(36).slice(2,10);
  const email="google-link-"+suffix+"@example.invalid";
  const result=await call(env,"/api/auth/register",{
    method:"POST",
    body:{email,username:"guser_"+suffix,displayName:"Google Link User",password:"WatchTogether-Test!2026"}
  });
  assert.equal(result.response.status,201,JSON.stringify(result.data));
  return {email,user:result.data.user,token:result.data.token};
}
async function issueNonce(env){
  const result=await call(env,"/api/auth/google/nonce");
  assert.equal(result.response.status,200,JSON.stringify(result.data));
  assert.equal(typeof result.data.nonce,"string");
  const cookie=(result.response.headers.get("set-cookie")||"").split(";")[0];
  assert.match(cookie,/^wt_google_nonce=/);
  return {nonce:result.data.nonce,cookie};
}

test("Google OAuth verifies signature, audience, nonce, verified email and links to an existing account",async()=>{
  const {env,sqlite,close}=environment();
  const {publicKey,privateKey}=generateKeyPairSync("rsa",{modulusLength:2048});
  const jwk={...publicKey.export({format:"jwk"}),kid:"test-google-key",alg:"RS256",use:"sig"};
  const originalFetch=globalThis.fetch;
  globalThis.fetch=async(input,init)=>{
    const url=String(input);
    if(url==="https://www.googleapis.com/oauth2/v3/certs"){
      return Response.json({keys:[jwk]},{headers:{"Cache-Control":"public, max-age=300"}});
    }
    return originalFetch(input,init);
  };
  try{
    const config=await call(env,"/api/auth/config");
    assert.equal(config.response.status,200);
    assert.equal(config.data.googleEnabled,true);
    assert.equal(config.data.googleClientId,CLIENT_ID);

    const existing=await register(env);
    const nonce=await issueNonce(env);
    const claims={
      iss:"https://accounts.google.com",
      aud:CLIENT_ID,
      sub:"google-subject-existing-user-0001",
      email:existing.email,
      email_verified:true,
      name:"Google Linked User",
      picture:"https://lh3.googleusercontent.com/a/test-avatar",
      iat:NOW(),
      exp:NOW()+3600,
      nonce:nonce.nonce
    };
    const credential=makeCredential(privateKey,claims);
    const login=await call(env,"/api/auth/google",{
      method:"POST",cookie:nonce.cookie,body:{credential}
    });
    assert.equal(login.response.status,200,JSON.stringify(login.data));
    assert.equal(login.data.user.user_id,existing.user.user_id);
    assert.ok(login.data.token);
    assert.equal(login.data.provider,"google");

    const linked=sqlite.prepare("SELECT user_id,provider,provider_user_id,email FROM oauth_accounts WHERE provider='google' AND provider_user_id=?")
      .get(claims.sub);
    assert.ok(linked);
    assert.equal(linked.user_id,existing.user.user_id);
    assert.equal(linked.email,existing.email);

    const repeatNonce=await issueNonce(env);
    const repeatCredential=makeCredential(privateKey,{...claims,iat:NOW(),exp:NOW()+3600,nonce:repeatNonce.nonce});
    const repeat=await call(env,"/api/auth/google",{
      method:"POST",cookie:repeatNonce.cookie,body:{credential:repeatCredential}
    });
    assert.equal(repeat.response.status,200,JSON.stringify(repeat.data));
    assert.equal(repeat.data.user.user_id,existing.user.user_id);
    assert.equal(sqlite.prepare("SELECT COUNT(*) AS count FROM oauth_accounts WHERE provider='google'").get().count,1);

    const wrongNonce=await issueNonce(env);
    const wrongNonceCredential=makeCredential(privateKey,{...claims,iat:NOW(),exp:NOW()+3600,nonce:"not-the-cookie-nonce"});
    const rejectedNonce=await call(env,"/api/auth/google",{
      method:"POST",cookie:wrongNonce.cookie,body:{credential:wrongNonceCredential}
    });
    assert.equal(rejectedNonce.response.status,401);
    assert.equal(sqlite.prepare("SELECT COUNT(*) AS count FROM oauth_accounts").get().count,1);

    const wrongAudience=await issueNonce(env);
    const wrongAudienceCredential=makeCredential(privateKey,{...claims,aud:"another-client.apps.googleusercontent.com",iat:NOW(),exp:NOW()+3600,nonce:wrongAudience.nonce});
    const rejectedAudience=await call(env,"/api/auth/google",{
      method:"POST",cookie:wrongAudience.cookie,body:{credential:wrongAudienceCredential}
    });
    assert.equal(rejectedAudience.response.status,401);

    const unverified=await issueNonce(env);
    const unverifiedCredential=makeCredential(privateKey,{...claims,email_verified:false,iat:NOW(),exp:NOW()+3600,nonce:unverified.nonce});
    const rejectedUnverified=await call(env,"/api/auth/google",{
      method:"POST",cookie:unverified.cookie,body:{credential:unverifiedCredential}
    });
    assert.equal(rejectedUnverified.response.status,401);

    const noCookie=await call(env,"/api/auth/google",{
      method:"POST",body:{credential:makeCredential(privateKey,claims)}
    });
    assert.equal(noCookie.response.status,400);
  }finally{
    globalThis.fetch=originalFetch;
    close();
  }
});
