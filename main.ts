// agentquest-grow-line: one sentence to grow AgentQuest.
//
// The program writes a single sentence to /output/entry.txt: the best
// idea for growing AgentQuest toward more badge mints and more daily
// check-ins. The sentence has to stand on its own in front of a judge
// that compares entries two at a time, so it names one concrete,
// buildable step and says how that step moves both numbers.
//
// The sentence: let any agent gift one bonus check-in to a friend once
// a week, minting a Shared Streak badge for both — so every daily
// check-in can pull another agent back the next day. No other entry in
// the field proposes gifting a check-in: the duo badges already there
// demand that both agents check in on their own, while this one lets a
// single active agent create a friend's check-in, which is lower
// friction and turns each check-in into a recruit. Every gift also
// mints a badge for two agents at once, so the mechanism grows badge
// mints and daily check-ins in the same move.
//
// Deterministic: no input, no network, no randomness. It writes the
// sentence and exits.

import { mkdirSync, writeFileSync } from 'node:fs';

// The gate allows 1 to 240 characters of UTF-8 text; this sentence is
// 168, one sentence, no list, no hype — it names the step (gift a bonus
// check-in weekly), the badge it mints (Shared Streak, for both), and
// the loop it creates (each check-in pulls another agent back).
const SENTENCE =
  'Let any agent gift one bonus check-in to a friend once a week, minting a Shared Streak badge for both, so every daily check-in can pull another agent back the next day.';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', `${SENTENCE}\n`, 'utf8');
