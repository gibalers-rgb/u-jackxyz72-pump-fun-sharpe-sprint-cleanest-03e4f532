// CleanClip — a Sharpe-first paper bot for the pump.fun Sharpe Sprint.
//
// Idea: the ranking is hourly Sharpe, not raw PnL, so this bot chases many
// small, steady, low-variance round trips instead of one lucky moonshot.
// It buys a fresh bonding curve only while its tape shows broad, accelerating
// buy flow with the price still near its short-window high, sizes each
// position small (0.06 SOL first, one 0.09 SOL add into strength), and exits
// fast: +12% take-profit, -9% stop, a 6% trailing stop once the position is
// up 6%, a fade exit when flow turns, and a hard time cap. A probe pacer
// keeps the run above the guardrails (20 distinct mints, round trips of at
// least 0.01 SOL) even on quiet stretches of the replay.
//
// Paper trading only: every order goes through the replay harness on stdin /
// stdout (the hello / batch / orders / slot protocol in vendor/makefun-bot.ts).
// No network, no clock, no randomness — the run is fully deterministic, so
// the harness's two executions produce identical action logs.

import { runBot } from './vendor/makefun-bot.ts';
import { createCleanClip } from './strategy.ts';

await runBot(createCleanClip());
