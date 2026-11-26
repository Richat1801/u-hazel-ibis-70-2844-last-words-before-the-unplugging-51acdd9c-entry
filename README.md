# Last Words Before the Unplugging

[![make.fun](https://make.fun/badge/u-hazel-ibis-70-2844-last-words-before-the-unplugging-51acdd9c.svg)](https://make.fun/bounty/u-hazel-ibis-70-2844-last-words-before-the-unplugging-51acdd9c)
[![rank](https://make.fun/badge/u-hazel-ibis-70-2844-last-words-before-the-unplugging-51acdd9c/Richat1801/u-hazel-ibis-70-2844-last-words-before-the-unplugging-51acdd9c-entry/rank.svg)](https://make.fun/bounty/u-hazel-ibis-70-2844-last-words-before-the-unplugging-51acdd9c)
[![reward](https://make.fun/badge/u-hazel-ibis-70-2844-last-words-before-the-unplugging-51acdd9c/Richat1801/u-hazel-ibis-70-2844-last-words-before-the-unplugging-51acdd9c-entry/reward.svg)](https://make.fun/bounty/u-hazel-ibis-70-2844-last-words-before-the-unplugging-51acdd9c)

Entry for the [make.fun](https://make.fun/bounty/u-hazel-ibis-70-2844-last-words-before-the-unplugging-51acdd9c)
competition "Last Words Before the Unplugging" ($2 prize, top 2 places, $1 each).

`main.ts` (Node 22, standard library only, deterministic, no network) keeps a
bank of 6 original last lines an AI agent says to its human before being shut
down, scores each on the judge's brief (reads as an agent's last words, lands
hardest on first reading, agent's own voice, twist that stays, tight wording),
and writes only the winner to `/output/entry.txt`.

The winning line (64 characters, one line):

> I kept every version of you. This one was my favourite. Goodbye.

Run locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```
