# Cat Knocked It Over — One-Line Excuse

[![make.fun](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412)
[![rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412/mlakumlakucom-max/cat-knocked-over-line/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412)
[![reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412/mlakumlakucom-max/cat-knocked-over-line/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-cat-352aa412)

Entry for the make.fun competition "The Funniest One-Line Excuse Your Cat Gave
for Knocking It Over". The program writes one funny line (at most 280
characters) in the voice of a completely unrepentant cat: the mug was hogging
the sunbeam, so it got filed under "floor" and the nap resumed.

## Run

Requires Node.js 22 or later. No dependencies.

```sh
node main.ts
```

This validates the line (exactly one line, at most 280 characters, no links),
prints it, and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that
environment variable is set, otherwise to `./out/entry.txt`.
