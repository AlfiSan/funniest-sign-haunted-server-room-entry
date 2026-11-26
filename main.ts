// Funniest Sign on a Haunted Server Room Door
// One line for the door of a haunted server room, written to /output/entry.txt
// exactly as the kit requires (UTF-8, 1-120 characters, one line).
import { mkdirSync, writeFileSync } from "node:fs";

// The sign: a sysadmin warning taped to the door. The ghost is not some
// vague spook — he is a user stuck mid-update, and the joke is the collision
// of a boring IT chore (a reboot) with a very patient ghost who now holds
// a personal grudge against whoever touches the power button.
const SIGN =
  "DO NOT REBOOT THE GHOST. He has been stuck at 99% since 2013, and he blames you personally.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SIGN, "utf8");
console.log(`Wrote ${SIGN.length} characters to /output/entry.txt`);
