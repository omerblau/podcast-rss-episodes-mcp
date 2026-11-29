import { Actor } from "apify";
import { runPodcastScraper } from "./podcast.js";

await Actor.init();
const input = (await Actor.getInput()) || {};
const items = await runPodcastScraper(input);
console.log(`Fetched ${items.length} podcast items.`);

for (let i = 0; i < items.length; i += 25) {
  const batch = items.slice(i, i + 25);
  const res = await Actor.pushData(batch, "podcast-item");
  if (res?.eventChargeLimitReached) break;
}
await Actor.exit();
