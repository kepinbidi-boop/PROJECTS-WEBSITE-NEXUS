import assert from "node:assert/strict";

const baseUrl = (process.env.WATCH_TOGETHER_BASE_URL || "https://watch-together-api.nexus-tav-online.workers.dev").replace(/\/+$/, "");
const timeoutMs = 15000;

async function get(url) {
  let lastError;
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      return await fetch(url, { signal: AbortSignal.timeout(timeoutMs), redirect: "follow" });
    } catch (error) {
      lastError = error;
      if (attempt === 2) break;
    }
  }
  throw lastError;
}

const pageResponse = await get(baseUrl + "/");
assert.equal(pageResponse.status, 200, "Watch Together homepage must return HTTP 200");
assert.match(pageResponse.headers.get("content-type") || "", /text\/html/i, "Homepage must be HTML");
const html = await pageResponse.text();
assert.match(html, /<title>Watch Together<\/title>/i, "Homepage title must identify Watch Together");
assert.match(html, /id="authForm"/, "Homepage must contain the authentication form");
assert.match(html, /id="content"/, "Homepage must contain the application content root");

const healthResponse = await get(baseUrl + "/api/health");
assert.equal(healthResponse.status, 200, "Health endpoint must return HTTP 200");
const health = await healthResponse.json();
assert.equal(health.ok, true, "Health endpoint must report ok=true");
assert.equal(health.service, "watch-together-api", "Health endpoint must identify the Watch Together API");
assert.equal(health.database, "connected", "Health endpoint must report the D1 binding as connected");

console.log("PASS  live homepage returns HTTP 200 and renders the auth/app shell");
console.log("PASS  live health endpoint returns HTTP 200 and reports database connected");
console.log(`Live smoke checks passed for ${baseUrl}`);
