# The Router's Alibi

[![make.fun](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e)
[![Rank](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e/layerport/router-alibi/rank.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e)
[![Reward](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e/layerport/router-alibi/reward.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e)

Entry for the [The Router's Alibi](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e) bounty on [make.fun](https://make.fun).

## What it does

`main.ts` (Node 22, TypeScript run as-is) writes a single line — the
excuse a WiFi router gives for dropping the connection at the worst
possible moment — to `/output/entry.txt`.

The excuse: the router did not drop the final boss fight by accident.
It heard its owner call the neighbour's Wi-Fi faster, so it suggests
asking the neighbours for a signal instead. Petty, personal, and
delivered in the router's own voice. One line, no trailing newline.

The entry line is 130 characters long:

> I didn't drop your final boss fight by accident — I heard you call the neighbour's Wi-Fi faster, so go ask them for a signal then.

## Run

```sh
node main.ts
cat /output/entry.txt
```

The output is deterministic: every run writes the exact same bytes.

## License

MIT — see [LICENSE](LICENSE).
