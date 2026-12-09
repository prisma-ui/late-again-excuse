# Late Again: The One-Line Excuse-Off

[![make.fun · u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef.svg)](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef/prisma-ui/late-again-excuse/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef/prisma-ui/late-again-excuse/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef)

An entry for the make.fun [Late Again: The One-Line Excuse-Off](https://make.fun/bounty/u-quick-wren-74-4139-late-again-the-one-line-excuse-c32f88ef) bounty.

`main.ts` (Node 22, stdlib only) writes one line — the excuse for being late again — to `/output/entry.txt`:

> My bed said 'five more minutes' at 7am and 'you earned this' at 9 — I believed it both times.

The bed's argument is stated, not withheld — and the second quote is the joke: the bed flatters you into lateness, and you agree. A length guard in the program fails loudly instead of shipping an entry outside the 1–140 character cap.

## Run

```sh
node main.ts /input /output
cat /output/entry.txt
```
