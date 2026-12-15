# spot-the-difference-game-v2

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/z1ef/spot-the-difference-game-v2/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/z1ef/spot-the-difference-game-v2/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Twin Tales is a storybook spot-the-difference game with four hand-painted procedural scenes — a sunny cottage garden, a cat café window, a harbor at dusk and a firelit library. Both pictures are painted by the same code from the same parameters, so they match everywhere except the 8–10 planted differences per scene: a sun that winks, a lighthouse lamp that went out, a cat that curled its tail the other way. Click either picture (or steer the keyboard ring with arrows/WASD + Enter, Tab to switch pictures) and a gold ring with a check badge lands on both; wrong guesses spend a limited budget with a red-X shake, three hints per scene pulse a violet ring around a hidden difference, and a 2× magnifier, Casual/Sharp difficulties, synthesized WebAudio chimes, drifting clouds, flickering firelight and a confetti shower keep the hunt lively from the title screen to the last star-rated win.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in a desktop browser. No build step and no network requests: every script, style and sound is generated from files under `game/`. The entry hand-in program is `main.ts` (Node 22): `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` copies `game/` and `screenshots/` to `out/` and writes `out/dossier.json`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=3p1xdg1h&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
