# Podcast & RSS Episode Scraper (Zero Proxy, MCP Ready)

Discover podcasts through the **Apple Podcasts (iTunes) directory** and extract **structured episodes — titles, MP3/audio enclosure URLs, durations, and publish dates — from any podcast RSS feed.** No proxies, no API key, no login.

Built for **podcast guest-booking agencies, PR and marketing teams, sponsorship buyers, media researchers, transcription/AI pipelines, and AI agents.**

## Two modes
1. **`search`** — find podcasts by keyword. Returns show title, host/author, genre, episode count, **RSS feed URL**, and Apple Podcasts URL.
2. **`episodes`** — parse a feed (via `rssUrl`, or auto-located from `query`) and return the latest episodes with direct **audio URLs** and durations.

## Use cases
- **Guest outreach lists:** find every active show in a niche and collect their feeds.
- **Sponsorship research:** compare shows by genre and episode count.
- **Transcription / RAG pipelines:** get direct audio URLs to feed Whisper or other speech-to-text models.
- **Competitive monitoring:** schedule a run to track new episodes from specific shows.
- **AI agents (MCP):** let Claude, Cursor, or n8n/LangChain agents search podcasts as a tool.

## Input
| Field | Type | Description |
|---|---|---|
| `mode` | Select | `search` or `episodes` |
| `query` | String | Podcast keyword (search) or show name to auto-locate its feed (episodes) |
| `rssUrl` | String | Optional RSS feed URL for `episodes` mode |
| `country` | String | Apple Podcasts storefront, e.g. `us`, `gb` |
| `maxResults` | Integer | 1–100 items (default 20) |

```json
{ "mode": "search", "query": "startup founders", "country": "us", "maxResults": 25 }
```

```json
{ "mode": "episodes", "query": "Lex Fridman Podcast", "maxResults": 10 }
```

## Output examples
Search mode:
```json
{
  "type": "podcast",
  "podcastId": "1434243584",
  "title": "Example Founders Podcast",
  "author": "Example Media",
  "genre": "Business",
  "trackCount": 312,
  "feedUrl": "https://feeds.example.com/founders.xml",
  "appleUrl": "https://podcasts.apple.com/us/podcast/id1434243584"
}
```
Episodes mode:
```json
{
  "type": "episode",
  "title": "#312 – Building in Public",
  "feedUrl": "https://feeds.example.com/founders.xml",
  "audioUrl": "https://cdn.example.com/ep312.mp3",
  "duration": "01:12:44",
  "publishedAt": "2026-11-26T08:00:00.000Z"
}
```

## Pricing (Pay-Per-Event)
- **`$0.001` per podcast or episode item** (`podcast-item`). 100 items cost about \$0.10.

## API & MCP integration
- **Actor ID:** `omerblau/podcast-rss-episodes-mcp`
- **Sync REST API:** `POST https://api.apify.com/v2/acts/omerblau~podcast-rss-episodes-mcp/run-sync-get-dataset-items?token=YOUR_TOKEN`
- **MCP:** callable as a tool via the Apify MCP server (`https://mcp.apify.com`).

## FAQ
**Do I need proxies?** No — it uses the public iTunes Search API and the podcast's own RSS feed.
**Does it download audio?** No, it returns direct audio URLs so you can download or transcribe them yourself.
