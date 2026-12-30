import { strict as assert } from "node:assert";
import { test } from "node:test";
import { fetchLatestRelease } from "./releases";

test("ignores known prerelease tags including nightly", async () => {
  const feed = [
    "<feed>",
    '<entry><link rel="alternate" href="https://github.com/example/proton/releases/tag/cachyos-11.0-20261221-nightly"/><updated>2026-12-30T13:33:47Z</updated></entry>',
    '<entry><link rel="alternate" href="https://github.com/example/proton/releases/tag/EM-11.0-1-beta1"/><updated>2026-12-20T00:00:00Z</updated></entry>',
    '<entry><link rel="alternate" href="https://github.com/example/proton/releases/tag/EM-10.0-37-rc2-HDR"/><updated>2026-12-19T00:00:00Z</updated></entry>',
    '<entry><link rel="alternate" href="https://github.com/example/proton/releases/tag/EM-11.0-0"/><updated>2026-12-16T21:11:19Z</updated></entry>',
    "</feed>",
  ].join("");
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async () =>
    ({ ok: true, status: 200, statusText: "OK", text: async () => feed }) as Response) as typeof fetch;
  try {
    assert.deepEqual(await fetchLatestRelease("https://example.test/releases.atom"), {
      tag: "EM-11.0-0",
      publishedAt: "2026-12-16T21:11:19Z",
    });
  } finally {
    globalThis.fetch = originalFetch;
  }
});
