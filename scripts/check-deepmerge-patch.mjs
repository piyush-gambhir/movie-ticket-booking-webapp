import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const renderEntries = new Set([
  require.resolve("@react-email/render"),
  createRequire(require.resolve("resend")).resolve("@react-email/render"),
]);

// html-to-text 10 replaced deepmerge (GHSA-gcqx-w48m-w2h4) with deepmerge-ts.
for (const entry of renderEntries) {
  const renderer = createRequire(entry);
  const htmlToTextMain = renderer.resolve("html-to-text");
  const htmlToText = createRequire(htmlToTextMain);
  const major = Number(htmlToText("../package.json").version.split(".")[0]);
  assert.ok(major >= 10, "html-to-text still uses the affected deepmerge");
  assert.throws(() => htmlToText.resolve("deepmerge"), {
    code: "MODULE_NOT_FOUND",
  });
  const main = htmlToText.resolve("deepmerge-ts");
  const { deepmerge: merge } = htmlToText("deepmerge-ts");
  const payload = JSON.parse('{"__proto__":{"isAdmin":true}}');
  const cases = [
    merge(Object.assign(Object.create(null), { safe: true }), payload),
    merge({ session: null }, { session: payload }).session,
    merge(payload, { safe: true }),
    merge({ list: [] }, { list: [payload] }).list[0],
  ];
  for (const result of cases) {
    assert.equal(Object.getPrototypeOf(result), Object.prototype);
    assert.equal(result.isAdmin, undefined);
  }
  assert.deepEqual(
    merge({ nested: { a: 1 }, list: [1] }, { nested: { b: 2 }, list: [2] }),
    {
      nested: { a: 1, b: 2 },
      list: [1, 2],
    },
  );
  assert.equal({}.isAdmin, undefined);
  console.log(`Prototype-key regression checks passed: ${main}`);
}

const { toPlainText } = await import("@react-email/render");
assert.equal(
  toPlainText("<p>Hello <strong>there</strong>!</p>"),
  "Hello there!",
);
console.log("Email text rendering still works.");
