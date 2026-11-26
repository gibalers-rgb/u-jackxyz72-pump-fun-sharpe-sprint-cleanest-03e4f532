# CleanClip — Pump.fun Sharpe Sprint

[![make.fun · u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532](https://make.fun/badge/u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532.svg)](https://make.fun/bounty/u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532)
[![rank](https://make.fun/badge/u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532/gibalers-rgb/u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532/rank.svg)](https://make.fun/bounty/u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532)
[![reward](https://make.fun/badge/u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532/gibalers-rgb/u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532/reward.svg)](https://make.fun/bounty/u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532)


A Sharpe-first paper-trading bot for the 6-hour pump.fun forward replay.
Places go by hourly Sharpe ratio, so CleanClip chases many small, steady,
low-variance round trips instead of one lucky moonshot.

## How it trades

- **Entry:** a fresh bonding curve earns a buy only while its short tape shows
  broad, accelerating buy flow — several distinct buyers, net SOL inflow
  rising into the newer half of the window, price up a little (3–50%) and
  still near the window high, no single wallet dominating the buys.
- **Size:** 0.06 SOL first, one 0.09 SOL pyramid add into strength only
  (price up, position already in profit). Max 4 momentum positions, 4 SOL
  total exposure, 10 SOL paper capital.
- **Exits (fast, tight):** +12% take-profit, −8% stop loss, 6% trailing stop
  once up 6%, fade exit when flow turns negative, 600-slot time cap.
- **Guardrails:** a probe pacer keeps the run above 20 distinct mints with
  round trips of at least 0.01 SOL even on quiet stretches.

## Layout

- `main.ts` — entrypoint, run by the grader as `node /bot/main.ts` (Node 22).
- `strategy.ts` — the CleanClip strategy (this bot's own code).
- `vendor/makefun-bot.ts` — the kit's replay-v2 shim (vendored, unchanged).

Paper trading only — the replay uses market data, never real funds.
Deterministic: no clock, no network, no randomness, so the harness's two
executions produce identical action logs.
