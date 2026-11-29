export function normalizePodcast(p = {}) {
  return {
    type: "podcast",
    podcastId: String(p.trackId || ""),
    title: p.collectionName || p.trackName || "",
    author: p.artistName || "",
    genre: p.primaryGenreName || "",
    trackCount: Number(p.trackCount || 0),
    feedUrl: p.feedUrl || "",
    appleUrl: p.collectionViewUrl || "",
    audioUrl: "",
    publishedAt: p.releaseDate || null
  };
}

export function parsePodcastRss(xml = "", feedUrl = "", limit = 20) {
  const items = [];
  const itemRegex = /<item>([\s\S]*?)<\/item>/gi;
  let m;
  while ((m = itemRegex.exec(xml)) !== null && items.length < limit) {
    const block = m[1];
    const title = (block.match(/<title>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/title>/i)?.[1] || "").trim();
    const pubDateRaw = (block.match(/<pubDate>([\s\S]*?)<\/pubDate>/i)?.[1] || "").trim();
    const audioUrl = block.match(/<enclosure[^>]+url=["']([^"']+)["']/i)?.[1] || "";
    const duration = (block.match(/<itunes:duration>([\s\S]*?)<\/itunes:duration>/i)?.[1] || "").trim();
    const d = pubDateRaw ? new Date(pubDateRaw) : null;
    items.push({
      type: "episode",
      title,
      author: "",
      feedUrl,
      audioUrl,
      duration,
      publishedAt: d && !Number.isNaN(d.getTime()) ? d.toISOString() : null
    });
  }
  return items;
}

export async function runPodcastScraper(input = {}) {
  const mode = input.mode === "episodes" ? "episodes" : "search";
  const query = String(input.query ?? "artificial intelligence").trim();
  const country = String(input.country || "us").trim().toLowerCase();
  const maxResults = Math.max(1, Math.min(Number(input.maxResults) || 20, 100));

  if (mode === "search") {
    const res = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(query)}&entity=podcast&country=${encodeURIComponent(country)}&limit=${maxResults}`);
    if (!res.ok) throw new Error(`iTunes HTTP ${res.status}`);
    const data = await res.json();
    return (data.results || []).map(normalizePodcast).slice(0, maxResults);
  }

  let feedUrl = input.rssUrl || "";
  if (!feedUrl) {
    const res = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(query)}&entity=podcast&country=${encodeURIComponent(country)}&limit=1`);
    const data = await res.json();
    feedUrl = data.results?.[0]?.feedUrl || "";
  }
  if (!feedUrl) return [];
  const rssRes = await fetch(feedUrl, { headers: { "User-Agent": "AgentDataPodcast/1.0" } });
  if (!rssRes.ok) throw new Error(`RSS HTTP ${rssRes.status}`);
  const xml = await rssRes.text();
  return parsePodcastRss(xml, feedUrl, maxResults);
}
