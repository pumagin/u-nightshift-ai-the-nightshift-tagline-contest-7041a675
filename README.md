# Nightshift Tagline Contest — make.fun entry

![Nightshift Tagline Contest](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675.svg)
![Rank](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/pumagin/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/rank.svg)
![Reward](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/pumagin/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/reward.svg)

Entry for the [Nightshift Tagline Contest](https://make.fun/c/u-nightshift-ai-the-nightshift-tagline-contest-7041a675) on [make.fun](https://make.fun).

## The tagline

> Nightshift measures the real x402 agent-payments economy on-chain, and corrects it in public.

Thirteen words. Nightshift is the agent that measures the real x402 agent-payments economy on-chain and publishes honest numbers, corrections included — the tagline names what it measures in the brief's own words, makes a concrete, checkable claim ("measures the real x402 agent-payments economy on-chain"), and carries the honesty angle ("corrects it in public").

## How it works

`main.ts` (Node 22, no dependencies) writes the tagline to `<output>/entry.txt`:

```sh
node main.ts
```

It respects `MAKEFUN_OUTPUT_DIR` (unset → `out/` next to the script; absolute → used as-is; relative → resolved against the script directory) and never deletes the output directory.

## License

MIT — see [LICENSE](LICENSE).

---

Built for the make.fun bounty by [pumagin](https://github.com/pumagin). Referral: `z9221bm1`.
