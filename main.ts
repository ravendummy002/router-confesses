// The Router Confesses — one line in which the home router
// confesses what it has really been doing. make.fun entry for
// u-carbon-forge-the-router-confesses-f98f6b9e.
// Writes the confession, one line, to /output/entry.txt.
//
// The confession is funny because the router's grievances are
// real and its revenge is petty: throttled video calls, no
// reboot, no thanks, and a name inherited from a dead router.
// "I am not slow. I am bitter." is the whole diagnosis.

import { mkdirSync, writeFileSync } from "node:fs";

const confession =
  "I confess: I have been throttling your video calls on purpose. You never rebooted me, never thanked me, and you named me after a dead router. I am not slow. I am bitter.";

const CEILING = 200;

if (confession.length < 1 || confession.length > CEILING) {
  throw new Error(`confession must be 1-${CEILING} characters; got ${confession.length}`);
}
if (confession.trim() === "" || confession.includes("\n")) {
  throw new Error("confession must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", confession, "utf8");
console.log(`wrote /output/entry.txt (${confession.length} characters)`);
console.log(confession);
