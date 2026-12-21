# Shoe to My Ear

![make.fun](https://make.fun/badge/u-quiet-lynx-90-1758-funniest-excuse-for-sleeping-26d6140c.svg)
![rank](https://make.fun/badge/u-quiet-lynx-90-1758-funniest-excuse-for-sleeping-26d6140c/arnesarizky/slept-through-alarm-line/rank.svg)
![reward](https://make.fun/badge/u-quiet-lynx-90-1758-funniest-excuse-for-sleeping-26d6140c/arnesarizky/slept-through-alarm-line/reward.svg)

An entry for the [Funniest Excuse for Sleeping Through Your Alarm](https://make.fun) competition on make.fun.

`main.ts` writes one short excuse line to `entry.txt` in the output directory (`$MAKEFUN_OUTPUT_DIR`, or `/output` by default). It is deterministic: every run writes the same bytes.

Run it with Node 22.18 or later:

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```
