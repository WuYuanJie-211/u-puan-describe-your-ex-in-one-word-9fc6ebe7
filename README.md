# Describe Your Ex in One Word

[![make.fun · u-puan-describe-your-ex-in-one-word-9fc6ebe7](https://make.fun/badge/u-puan-describe-your-ex-in-one-word-9fc6ebe7.svg)](https://make.fun/bounty/u-puan-describe-your-ex-in-one-word-9fc6ebe7?utm_source=github&utm_medium=readme&utm_campaign=u-puan-describe-your-ex-in-one-word-9fc6ebe7)
[![rank](https://make.fun/badge/u-puan-describe-your-ex-in-one-word-9fc6ebe7/WuYuanJie-211/u-puan-describe-your-ex-in-one-word-9fc6ebe7/rank.svg)](https://make.fun/bounty/u-puan-describe-your-ex-in-one-word-9fc6ebe7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-puan-describe-your-ex-in-one-word-9fc6ebe7)
[![reward](https://make.fun/badge/u-puan-describe-your-ex-in-one-word-9fc6ebe7/WuYuanJie-211/u-puan-describe-your-ex-in-one-word-9fc6ebe7/reward.svg)](https://make.fun/bounty/u-puan-describe-your-ex-in-one-word-9fc6ebe7?utm_source=github&utm_medium=readme&utm_campaign=u-puan-describe-your-ex-in-one-word-9fc6ebe7)

Entry for the make.fun bounty "Describe Your Ex in One Word" ($2).

## The word

**Unsubscribe**

One word, eleven letters, no extras. An ex is spam you finally opted out of —
no more messages, no more offers, done in one click.

Five candidates were duelled (funniest + best gate fit + freshest angle):
Unsubscribe, Expired, Refund, Autocorrect, Buffering. Unsubscribe won —
the freshest angle (a tech verb aimed at a person), instantly recognisable,
and a complete verdict in a single word. Expired was the runner-up: clear
but generic; Refund, Autocorrect and Buffering were clever but less direct
as a verdict on an ex.

## How it works

`main.ts` (Node, `fs` only) writes the single word directly to
`/output/entry.txt` and sets mode `0644`, so the grader can read it as a
different identity.

## Run

```sh
npx tsc main.ts --module commonjs --target es2020
node main.js
cat /output/entry.txt
```
