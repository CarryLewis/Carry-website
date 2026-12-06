import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { Script, runInNewContext } from "node:vm";

const projectPath = "/projects/prototype/clinical-case-workspace/";
const root = resolve("public/clinical-case-workspace");
const project = JSON.parse(readFileSync("content/projects/clinical-case-workspace.json", "utf8"));
assert(!project.demoUrl, "The project must not expose a separate short demo");
assert(!project.repoUrl, "Private source repository must not become a public link");
assert(!existsSync(resolve(root, "project-data.json")), "Knowledge metadata must not be published");

for (const locale of ["zh", "en"]) {
  const english = locale === "en";
  const filename = english ? "index.en.html" : "index.html";
  const route = (english ? "/en" : "") + projectPath;
  const html = readFileSync(resolve(root, filename), "utf8");
  assert(html.includes('lang="' + (english ? "en" : "zh-CN") + '"'));
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.equal((html.match(/<button\b[^>]*role="tab"/g) || []).length, 6);
  for (const heading of english
    ? ["Why reorganize the workspace?", "Architecture and knowledge connections", "Completing a study session", "Development status and validation limits"]
    : ["为什么重新组织这个工作台", "架构与知识关联", "一次学习怎样完成", "开发进度与验证边界"]) {
    assert(html.includes(heading), locale + ": missing complete overview section " + heading);
  }
  assert(html.includes(english ? "simulated for interaction tests" : "交互测试模拟"), "Simulated analysis must remain explicit");
  assert(html.includes("0.6.2"));
  assert(!html.includes("0.6.1"), "Old interface version presented as current");
  assert(!/href="(?:\.\.\/)?demo\//.test(html), "No short demo entry in the complete overview");
  assert(!/\/Users\/|file:\/\/|collection:\/\/|https:\/\/app\.notion\.com|github_pat_|ghp_[A-Za-z0-9]{20,}/.test(html), "Private identifier or local path");
  assert(!/\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/.test(html), "Private entity ID");
  assert(!/\bfetch\s*\(|XMLHttpRequest|WebSocket|sendBeacon/.test(html), "Unexpected network API");
  assert(html.includes("connect-src 'none'"));
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(new Set(ids).size, ids.length, "Duplicate IDs");
  for (const m of html.matchAll(/aria-controls="([^"]+)"/g)) assert(ids.includes(m[1]), "Missing tab panel");
  for (const m of html.matchAll(/(?:src|data-image)="(assets\/[^"]+)"/g)) assert(existsSync(resolve(root, m[1])), "Missing local image: " + m[1]);
  for (const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) new Script(m[1]);

  const redirect = readFileSync(resolve(root, "demo", filename), "utf8");
  assert(redirect.includes('content="0;url=' + route + '"'), "Legacy URL must open the full overview");
  assert(!/<h1\b|role="tab"/.test(redirect), "Legacy URL must not retain a short overview");
  let target;
  const script = redirect.match(/<script>([\s\S]*?)<\/script>/)[1];
  runInNewContext(script, { location: { search: "?ref=old", hash: "#summary", replace(url) { target = url; } } });
  assert.equal(target, route + "?ref=old#summary", "Legacy redirect must preserve deep links");

  if (process.argv.includes("--export")) {
    const page = readFileSync(resolve("out", route.slice(1), "index.html"), "utf8").replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
    const home = readFileSync(resolve("out", english ? "en/index.html" : "index.html"), "utf8").replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
    const card = [...home.matchAll(/<article\b[\s\S]*?<\/article>/g)].map(m => m[0]).find(m => m.includes("Clinical Case Workspace"));
    assert(card, "Clinical project must be on the homepage");
    const links = [...card.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map(m => m[1]);
    assert.deepEqual(links, [route], locale + ": homepage must have one entry to the complete overview");
    assert(page.includes('lang="' + (english ? "en" : "zh-CN") + '"'));
    assert.equal((page.match(/<h1\b/g) || []).length, 1);
    assert.equal((page.match(/role="tab"/g) || []).length, 6);
    assert(page.includes(english ? "Why reorganize the workspace?" : "为什么重新组织这个工作台"));
    assert(!/href="[^"]*\/demo\//.test(page), "Exported page links to short demo");
    const counterpart = (english ? "" : "/en") + projectPath;
    assert(page.includes('href="' + counterpart + '"'), "Language switch must stay on the project overview");
  }
}
console.log("Verified complete Chinese/English overviews, six-screen tours, privacy, assets, legacy redirects" + (process.argv.includes("--export") ? ", exported homepage entries and project language switches." : "."));

