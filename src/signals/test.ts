import { extractSignals } from "./extractSignals";
import {
  tiktokMusicFestival,
  googleTechConference,
  metaFoodFestival,
} from "../data/campaignExamples";

console.log("=== TikTok Music Festival ===");
console.log(JSON.stringify(extractSignals(tiktokMusicFestival), null, 2));

console.log("\n=== Google Tech Conference ===");
console.log(JSON.stringify(extractSignals(googleTechConference), null, 2));

console.log("\n=== Meta Food Festival ===");
console.log(JSON.stringify(extractSignals(metaFoodFestival), null, 2));