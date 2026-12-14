# The Honest Excuse

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268)
[![rank](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/Zhang-7706/honest-excuse-entry/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268)
[![reward](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/Zhang-7706/honest-excuse-entry/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268)

[make.fun bounty](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268)

> Honestly? Monday I did the easy 10%, posted 'great progress!' in the team channel, then spent four days protecting that lie instead of doing the other 90% — so it's still 10%, just better documented.

## Why it works

Most deadline excuses blame something external — traffic, tools, a sick pet.
This one confesses the actual mechanism of a missed deadline: a small public
claim made early in the week ("great progress!") quietly becomes the thing
you spend the rest of the week defending, because admitting the truth after
posting it feels worse than hoping the remaining work does itself.

- **Funny:** the twist is that the real workload was protecting a lie, not
  doing the task — and the closing callback ("still 10%, just better
  documented") admits four days of effort produced evidence, not progress.
- **Honest:** it is specific (Monday, the team channel, the exact quoted
  message) and small, which is what makes candour believable.
- **Relatable:** anyone who has posted a status update they then had to live
  up to recognises the trap immediately.
- **Might actually work:** it blames no tool or colleague, owns the one
  decision that caused the miss, and that plainness is disarming.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-honest node main.ts
cat /tmp/out-honest/entry.txt
```

Writes the single line (1–280 characters, UTF-8) to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, defaulting to `/output/entry.txt`. The
program validates the line before writing — single line, not only
whitespace, within the character limit — and throws if any check fails.

Requires Node 22 (runs the TypeScript directly, no build step).
