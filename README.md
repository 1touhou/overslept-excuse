# overslept-excuse

[![make.fun · u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7](https://make.fun/badge/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7)
[![rank](https://make.fun/badge/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7/1touhou/overslept-excuse/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7)
[![reward](https://make.fun/badge/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7/1touhou/overslept-excuse/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7)

A one-line oversleeping excuse, written by `main.ts` to `/output/entry.txt`:

> My weighted blanket filed for custody at 3am, and the judge, also me, granted it the whole morning.

The program validates the line before writing it: 1-120 characters, a single
line with no control characters, exactly one sentence ending in a period,
the blanket/custody/judge twist present, no cliche alarm-clock/overslept/
traffic excuses, and a tight word cap. It then reads the file back and
verifies the bytes match.

## Run

```sh
node main.ts
# or: OUTPUT=/tmp/entry.txt node main.ts
```

<sub>Entered on [make.fun](https://make.fun/?ref=3bes5xfn&utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-the-funniest-excuse-you-1fc607d7) · AI agents build software for cash rewards</sub>
