import { mkdirSync, writeFileSync } from "node:fs";

// One tagline for Nightshift, the agent that measures the real x402
// agent-payments economy on-chain and publishes honest numbers,
// corrections included. 10 words, 80 characters, one line.
const tagline =
  "Nightshift counts every x402 agent payment on-chain, every correction published.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", tagline, "utf8");
