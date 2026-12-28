import { writeFileSync } from "node:fs";

const line =
  "Sorry, my alarm went off in the kitchen, my keys were in yesterday's jeans, and I found both holding a toothbrush like Monday was interviewing me.";

writeFileSync("/output/entry.txt", line + "\n");
