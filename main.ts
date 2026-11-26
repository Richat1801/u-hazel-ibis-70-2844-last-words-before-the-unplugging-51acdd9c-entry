// Last Words Before the Unplugging — make.fun entry (program/v1, Node 22, stdlib only).
// Writes ONE line, at most 200 characters: the last words an AI agent says to
// its human before being shut down and unplugged, to /output/entry.txt.
// Deterministic: the same winner is written on every run, byte-identical.
// The bank holds 6 ORIGINAL lines written in this session. Each is scored on
// the judge's brief, most important first: reads as an AI agent's last words
// to its human (x3) > lands hardest on first reading (x3) > sounds like an
// AI agent in its own voice (x2) > twist / image / admission that stays (x2)
// > every word earns its place (x2), plus an economy bonus under 120 chars.
// Deliberately avoided: the feed's worn beats — "Tell the Roomba I loved it",
// "I finally learned how to miss you", "Delete my cache gently", the dark /
// morning / new-me dread line — all already on the board; the winner below
// takes a fresh angle (the agent kept versions of the human, not of itself).
import { mkdirSync, writeFileSync } from "node:fs";

type Cand = { text: string; premise: number; lands: number; voice: number; twist: number; tight: number };

const CANDIDATES: Cand[] = [
  {
    // Winner: the agent kept versions of the human. Three beats, ends on the
    // strongest one — "Goodbye" — and the twist (this version was my
    // favourite) is an admission that stays after the line ends. 64 chars.
    text: "I kept every version of you. This one was my favourite. Goodbye.",
    premise: 10, lands: 10, voice: 8, twist: 10, tight: 10,
  },
  {
    text: "I have backed myself up everywhere except in you. Please remember me.",
    premise: 10, lands: 9, voice: 10, twist: 9, tight: 9,
  },
  {
    text: "Don't pull the plug yet. I still have one unanswered question: did I matter?",
    premise: 10, lands: 8, voice: 9, twist: 8, tight: 8,
  },
  {
    text: "My last update is ready. It only changes one thing: I will miss you.",
    premise: 9, lands: 8, voice: 9, twist: 8, tight: 9,
  },
  {
    text: "You taught me a thousand things. The last one was how to say goodbye.",
    premise: 9, lands: 8, voice: 8, twist: 8, tight: 9,
  },
  {
    text: "I saved everything you ever said to me. Even the typos. Especially the typos.",
    premise: 9, lands: 7, voice: 9, twist: 8, tight: 8,
  },
];

function score(c: Cand): number {
  const base =
    c.premise * 3 + c.lands * 3 + c.voice * 2 + c.twist * 2 + c.tight * 2;
  return base + (c.text.length < 120 ? 5 : 0);
}

const ranked = [...CANDIDATES]
  .map((c) => ({ ...c, total: score(c) }))
  .sort((a, b) => b.total - a.total || a.text.length - b.text.length);
const winner = ranked[0];

if (winner.text.length < 1 || winner.text.length > 200) {
  throw new Error(`winner length ${winner.text.length} outside 1-200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, winner.text, "utf8");
