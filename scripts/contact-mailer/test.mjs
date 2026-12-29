import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { z } from "zod";

const secret = "not-a-real-secret-".repeat(3);
const root = new URL("../../", import.meta.url);
const code = readFileSync(new URL("src/app/api/contact/route.js", root), "utf8")
  .replace(/^import .*;$/gm, "").replace("export async function POST", "async function POST");
const env = { CONTACT_SCRIPT_URL: "https://script.google.com/macros/s/mock/exec", CONTACT_SCRIPT_SECRET: secret };
let called = 0;
let network = async (url, options) => {
  called++;
  assert.equal(url, env.CONTACT_SCRIPT_URL);
  const data = JSON.parse(options.body);
  assert.equal(data.token, secret);
  assert.equal(data.email, "tester@example.com");
  assert.equal(options.redirect, "manual");
  return new Response(JSON.stringify({ ok: true }));
};
const context = vm.createContext({
  z, URL, AbortSignal, process: { env },
  NextResponse: { json: (body, init) => Response.json(body, init) },
  fetch: (...args) => network(...args),
});
const post = vm.runInContext(code + "\nPOST", context);
const req = (data, origin = "https://andreimar.in") => new Request("https://andreimar.in/api/contact", {
  method: "POST", headers: { origin, "Content-Type": "application/json" }, body: JSON.stringify(data),
});
const good = { name: "Tester", email: "tester@example.com", message: "Testing", website: "" };
assert.equal((await post(req(good))).status, 200);
assert.equal(called, 1);
assert.equal((await post(req(good, "https://bad.example"))).status, 403);
assert.equal((await post(req({ ...good, email: "bad" }))).status, 400);
assert.equal((await post(req({ ...good, website: "bot" }))).status, 400);
assert.equal((await post(req({ ...good, message: "x".repeat(4001) }))).status, 400);
assert.equal(called, 1);
network = async () => new Response(JSON.stringify({ ok: false, code: "rate_limited" }));
assert.equal((await post(req(good))).status, 429);
network = async () => new Response("HTML login screen", { status: 200 });
assert.equal((await post(req(good))).status, 502);
network = async (url, options) => {
  if (url === env.CONTACT_SCRIPT_URL) return new Response(null, { status: 302, headers: { location: "https://script.googleusercontent.com/macros/echo?one-time=1" } });
  assert.equal(options.body, undefined);
  return Response.json({ ok: true });
};
assert.equal((await post(req(good))).status, 200);
network = async () => new Response(null, { status: 302, headers: { location: "https://example.com/" } });
assert.equal((await post(req(good))).status, 502);
delete env.CONTACT_SCRIPT_SECRET;
assert.equal((await post(req(good))).status, 503);

let sends = [];
const props = new Map([["CONTACT_SCRIPT_SECRET", secret], ["CONTACT_RECIPIENT", "owner@example.com"]]);
const cache = new Map();
const gas = vm.createContext({
  ContentService: { MimeType: {JSON:"json"}, createTextOutput: text => ({setMimeType: () => JSON.parse(text)}) },
  PropertiesService: {getScriptProperties: () => ({getProperty: key => props.get(key), setProperties: obj => Object.entries(obj).forEach(([k,v])=>props.set(k,v))})},
  LockService: {getScriptLock: () => ({tryLock:()=> true, releaseLock:()=>{}})},
  Utilities: {formatDate:()=> "2026-12-30", DigestAlgorithm: {SHA_256: "sha"}, computeDigest:(_,x)=>x, base64EncodeWebSafe:x=>x},
  CacheService: {getScriptCache:()=>({get:key=>cache.get(key), put:(key,value)=>cache.set(key,value)})},
  MailApp: {getRemainingDailyQuota:()=>100, sendEmail: msg=>sends.push(msg)},
});
const handler = vm.runInContext(readFileSync(new URL("scripts/contact-mailer/Code.gs", root), "utf8")+"\ndoPost",gas);
const invoke = data => handler({postData:{contents:JSON.stringify(data)}});
assert.equal(invoke({...good,token:"wrong"}).ok,false);
assert.equal(sends.length,0);
for(let i=0;i<3;i++) assert.equal(invoke({...good,token:secret,to:"attacker@example.com"}).ok,true);
assert.equal(sends[0].to,"owner@example.com");
assert.equal(sends[0].replyTo,good.email);
assert.equal(invoke({...good,token:secret}).code,"rate_limited");
props.set("CONTACT_COUNT","30");
assert.equal(invoke({...good,email:"another@example.com",token:secret}).code,"rate_limited");
assert.equal(sends.length,3);
console.log("Contact route and Apps Script mocked tests passed; no email sent.");
