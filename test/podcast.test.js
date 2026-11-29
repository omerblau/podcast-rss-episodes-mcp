import test from "node:test";
import assert from "node:assert/strict";
import { parsePodcastRss, runPodcastScraper } from "../src/podcast.js";

test("parsePodcastRss extracts episode title and audioUrl", () => {
  const xml = '<rss><channel><item><title><![CDATA[Ep 1]]></title><pubDate>Mon, 01 Jan 2026 00:00:00 GMT</pubDate><enclosure url="https://cdn.example.com/ep1.mp3" type="audio/mpeg"/><itunes:duration>12:34</itunes:duration></item></channel></rss>';
  const eps = parsePodcastRss(xml, "https://example.com/feed.xml", 5);
  assert.equal(eps.length, 1);
  assert.equal(eps[0].title, "Ep 1");
  assert.equal(eps[0].audioUrl, "https://cdn.example.com/ep1.mp3");
});

test("live smoke test searches iTunes podcasts", async () => {
  const items = await runPodcastScraper({ mode: "search", query: "ai", maxResults: 2 });
  assert.equal(items.length, 2);
  assert.ok(items[0].title.length > 0);
});
