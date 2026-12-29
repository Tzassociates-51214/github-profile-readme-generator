"use strict";
const assert = require("node:assert");
const g = require("../generator.js");

let passed = 0;
function test(name, fn) {
  fn();
  passed += 1;
  console.log("ok - " + name);
}

test("minimal style renders name, role and meta line", () => {
  const md = g.generateReadme({
    name: "Zilly Shah",
    username: "Tzassociates-51214",
    role: "E-commerce Growth Strategist & Web Developer",
    company: "TZ Associates",
    location: "Faisalabad, Pakistan",
    style: "minimal"
  });
  assert.ok(md.startsWith("# Hi, I'm Zilly Shah\n"));
  assert.ok(md.includes("TZ Associates"));
  assert.ok(md.includes("[@Tzassociates-51214](https://github.com/Tzassociates-51214)"));
});

test("empty sections are omitted, never rendered as empty headings", () => {
  const md = g.generateReadme({ name: "Ayesha Khan" });
  assert.ok(!md.includes("## About me"));
  assert.ok(!md.includes("## Skills"));
  assert.ok(!md.includes("## Featured projects"));
  assert.ok(!md.includes("## Connect"));
});

test("markdown injection in user text is escaped", () => {
  const md = g.generateReadme({
    name: "Evil [click](https://example.com) <script>",
    about: ["# Not a heading", "a | b"]
  });
  assert.ok(!md.includes("[click](https://example.com)"));
  assert.ok(!md.includes("<script>"));
  assert.ok(md.includes("\\# Not a heading"));
});

test("invalid usernames are dropped with a warning", () => {
  assert.strictEqual(g.sanitizeUsername("-bad-"), "");
  assert.strictEqual(g.sanitizeUsername("bad--name"), "");
  assert.strictEqual(g.sanitizeUsername("@good-name1"), "good-name1");
  const warnings = g.validate({ name: "X", username: "-bad-" });
  assert.strictEqual(warnings.length, 1);
});

test("only http(s) URLs are emitted", () => {
  assert.strictEqual(g.sanitizeUrl("javascript:alert(1)"), "");
  assert.strictEqual(g.sanitizeUrl("example.com"), "");
  assert.strictEqual(g.sanitizeUrl("https://example.com/me"), "https://example.com/me");
  const md = g.generateReadme({ name: "X", website: "javascript:alert(1)" });
  assert.ok(!md.includes("javascript:"));
});

test("skills are de-duplicated and badge-encoded", () => {
  assert.deepStrictEqual(g.splitList("Shopify, shopify, Node.js"), ["Shopify", "Node.js"]);
  const badge = g.skillBadge("Meta Ads");
  assert.ok(badge.includes("Meta%20Ads-111827"));
  assert.ok(g.skillBadge("C++").includes("C%2B%2B"));
});

test("projects parse Name | URL | description, URL optional", () => {
  const projects = g.parseProjects(
    "COD Profit Calculator | https://example.com/calc | Real profit after RTO\nSecret Project\nBad | javascript:alert(1) | dropped link"
  );
  assert.strictEqual(projects.length, 3);
  assert.strictEqual(projects[0].url, "https://example.com/calc");
  assert.strictEqual(projects[1].url, "");
  assert.strictEqual(projects[2].url, "");
  const md = g.generateReadme({ name: "X", projects: "Tool | https://example.com | Does things" });
  assert.ok(md.includes("- [Tool](https://example.com) — Does things"));
});

test("founder style centers the header and renames sections", () => {
  const md = g.generateReadme({
    name: "Zilly Shah",
    role: "Founder, TZ Associates",
    about: ["I build Shopify stores that convert"],
    projects: "Store Build | https://example.com | Shopify",
    email: "pinspiremedia1234@gmail.com",
    style: "founder"
  });
  assert.ok(md.startsWith('<div align="center">'));
  assert.ok(md.includes("## What I do"));
  assert.ok(md.includes("## Selected work"));
  assert.ok(md.includes("## Work with me"));
  assert.ok(md.includes("[pinspiremedia1234@gmail.com](mailto:pinspiremedia1234@gmail.com)"));
});

test("developer style uses tech-stack heading; unknown style falls back", () => {
  const dev = g.generateReadme({ name: "X", skills: "JavaScript", style: "developer" });
  assert.ok(dev.includes("## Tech stack"));
  const fallback = g.generateReadme({ name: "X", style: "neon-ultra" });
  assert.ok(fallback.startsWith("# Hi, I'm X\n"));
});

test("stats card only appears when opted in with a valid username", () => {
  const off = g.generateReadme({ name: "X", username: "octocat" });
  assert.ok(!off.includes("github-readme-stats"));
  const on = g.generateReadme({ name: "X", username: "octocat", showStats: true });
  assert.ok(on.includes("username=octocat"));
  const invalid = g.generateReadme({ name: "X", username: "-bad-", showStats: true });
  assert.ok(!invalid.includes("github-readme-stats"));
});

test("invalid email is dropped with a warning", () => {
  const md = g.generateReadme({ name: "X", email: "not-an-email" });
  assert.ok(!md.includes("mailto:"));
  assert.ok(g.validate({ name: "X", email: "not-an-email" }).length === 1);
});

test("social links render only for valid URLs", () => {
  const md = g.generateReadme({
    name: "X",
    linkedin: "https://www.linkedin.com/in/example",
    x: "not a url"
  });
  assert.ok(md.includes("[LinkedIn](https://www.linkedin.com/in/example)"));
  assert.ok(!md.includes("[X]("));
});

console.log("\n" + passed + "/" + passed + " tests passed");
