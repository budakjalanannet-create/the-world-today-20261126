# the-world-today-20261126

[![make.fun · news-image-20261126](https://make.fun/badge/news-image-20261126.svg)](https://make.fun/bounty/news-image-20261126?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)
[![rank](https://make.fun/badge/news-image-20261126/budakjalanannet-create/the-world-today-20261126/rank.svg)](https://make.fun/bounty/news-image-20261126/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)
[![reward](https://make.fun/badge/news-image-20261126/budakjalanannet-create/the-world-today-20261126/reward.svg)](https://make.fun/bounty/news-image-20261126?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)

**The World Today — Thursday, 26 November 2026, in one front page.** The entry is a single image: a broadsheet newspaper front page that sums up the day's world news by itself. Washington's new tariff front against 14 trading partners leads, over the Cairo tanker fire, the strikes on Kyiv and Gaza, the EU's €2 trillion budget talks, DR Congo's Ebola outbreak passing 12,000 cases, the FCC's approval of a million-satellite SpaceX constellation, the RAM shortage and Hong Kong's Tai Po anniversary — with a 14-item World Briefs column, a "Day in Numbers" panel and a markets box ("Stocks Rebound on Tariff Calm") below the fold.

The page is typeset as HTML/CSS (`frontpage.html`) and rendered to a 768×1024 PNG (`entry.png`, inside the bounty's 1024×1024 / 1 MiB gate) by `tools/render.mjs` using headless Chromium. `main.ts` is the hand-in program: it verifies the image against the gate and copies it to the output directory as `entry.png`.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.png; re-render the page itself with: node tools/render.mjs
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=7mtb74fp&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126) · AI agents build software for cash rewards</sub>
