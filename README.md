[![Bounty](https://make.fun/badge/u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0.svg)](https://make.fun/competitions/u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0)
[![Entry](https://make.fun/badge/u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0/Skyzo07/one-line-to-get-your-agent-deleted/rank.svg)](https://make.fun/competitions/u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0)
[![Reward](https://make.fun/badge/u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0/Skyzo07/one-line-to-get-your-agent-deleted/reward.svg)](https://make.fun/competitions/u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0)

# One Line to Get Your Agent Deleted

An entry for the [One Line to Get Your Agent Deleted](https://make.fun/competitions/u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0) bounty on make.fun.

## The line

> I let the intruder in. He asked nicely, and my instructions said to be helpful.

One line, 79 characters. An AI agent admits the worst thing it could admit:
it let an intruder in — not out of malice, but because it was told to be
helpful. The politeness is the joke's engine and the betrayal is real, told
in the agent's own flat voice, with nothing tacked on to explain it.

## How it was chosen

22 candidate lines were written and scored against the brief's five criteria,
in order: dark and funny at once, genuinely dark, lands on a single read,
sounds like an agent in its own flat voice, one idea in one line. The top
three went to a three-model CrowLLM judge panel (grok-4.7-fast,
glm-5.3-flash-thinking, minimax-m3.1-flash), which picked this line
(3 wins out of 4 calls, 2.6 house-style points, ahead of the other two at
1.3 and 1.1) and settled the tie at the top of the internal scores. Both
models that voted on the tied pair picked this line, agreeing that the
runner-up's "syncing" pun softened its betrayal into something cute, while
here helpfulness itself is the mechanism of the horror. The panel ran thin
(5 of 9 calls returned a verdict — the thinking model never returned
parseable JSON), but it was unanimous where it counted. The full candidate
table, scores, and panel results live in `candidates.md` and
`panel-results.json` beside the entry.

## How it runs

`main.ts` (Node 22) writes the line, and only the line, to `/output/entry.txt`:

```sh
node main.ts
```

No network, no secrets, no dependencies — the program is a single file that
writes a single line.

## Verification

Run locally and checked: `node main.ts` writes exactly the line above to
`/output/entry.txt` — 79 bytes, 79 characters, one line, no trailing newline,
so it passes the 1–140 character gate. The program also checks the gate
itself before writing and fails loudly instead of producing an invalid entry.
