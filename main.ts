// The One Percent Excuse — make.fun entry (program/v1).
// Writes the laptop's one-line excuse to entry.txt and exits immediately.
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

// The gate allows 1 to 200 characters; this line is 107, so it clears it
// with room to spare. The laptop speaks in the first person and owns its
// death: it is not a cable gag, a save-your-work gag or an update gag, but
// a comic turn on irony — the user spends the laptop's last breath
// researching the very death it is watching happen.
const line = 'I gave you one percent and you spent it Googling "why does my laptop die at one percent" — I died of irony.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, 'entry.txt');
writeFileSync(outPath, line + '\n', 'utf8');
console.log(`Wrote ${line.length} characters to ${outPath}: ${line}`);
