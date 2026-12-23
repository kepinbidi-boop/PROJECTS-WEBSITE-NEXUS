import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
const root=resolve(dirname(fileURLToPath(import.meta.url)),"..");
const html=readFileSync(resolve(root,"apps/web/index.html"),"utf8");

test("developer information has a first-class navigation destination",()=>{
  assert.match(html,/<button data-screen="about"/);
  assert.match(html,/if\(S\.screen==="about"\)about\(\)/);
});
test("developer page identifies Narevv and offers the supplied YouTube destination",()=>{
  const i=html.indexOf("function about()");
  const j=html.indexOf("function profile(",i);
  assert.notEqual(i,-1);
  const about=html.slice(i,j);
  assert.match(about,/Narevv/);
  assert.match(about,/https:\/\/www\.youtube\.com\/@narevvsky/);
  assert.match(about,/target="_blank"/);
  assert.match(about,/rel="noopener noreferrer"/);
});
