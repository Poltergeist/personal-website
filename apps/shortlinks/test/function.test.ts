import assert from "node:assert/strict";
import { test } from "node:test";
import { validate } from "@site/links";
import { functionCode, MAX_CODE_BYTES } from "../lib/function-code.ts";

type Result = { statusCode: number; headers: Record<string, { value: string }> };

/** Runs the generated function the way CloudFront would, on one path. */
function run(links: Record<string, string>, uri: string): Result {
  const handler = new Function(`${functionCode(links, "https://site.example/")}\nreturn handler;`)();
  return handler({ request: { uri } });
}

const links = { cv: "https://example.com/cv.pdf?a=1&b=2" };

test("known slug redirects permanently, with or without trailing slash or capitals", () => {
  for (const uri of ["/cv", "/cv/", "/CV"]) {
    const r = run(links, uri);
    assert.equal(r.statusCode, 301);
    assert.equal(r.headers.location.value, links.cv);
  }
});

test("bare host and unknown slug go to the site", () => {
  for (const uri of ["/", "/nope", "/constructor", "/__proto__"]) {
    const r = run(links, uri);
    assert.equal(r.statusCode, 302, uri);
    assert.equal(r.headers.location.value, "https://site.example/");
  }
});

test("validate rejects bad slugs and non-https addresses", () => {
  assert.throws(() => validate({ "Bad Slug": "https://example.com/" }));
  assert.throws(() => validate({ "a--b": "https://example.com/" }));
  assert.throws(() => validate({ ok: "http://example.com/" }));
  assert.throws(() => validate({ ok: "not a url" }));
  assert.doesNotThrow(() => validate({ "my-link-2": "https://example.com/" }));
});

test("too many links fail instead of deploying a broken function", () => {
  const many = Object.fromEntries(
    Array.from({ length: 400 }, (_, i) => [`l${i}`, `https://example.com/${"x".repeat(20)}`]),
  );
  assert.throws(() => functionCode(many, "https://site.example/"), new RegExp(String(MAX_CODE_BYTES)));
});
