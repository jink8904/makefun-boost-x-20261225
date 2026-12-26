# makefun-boost-x-20261225

[![make.fun · boost-x-daily-20261225-2000](https://make.fun/badge/boost-x-daily-20261225-2000.svg)](https://make.fun/bounty/boost-x-daily-20261225-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261225-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261225-2000/jink8904/makefun-boost-x-20261225/rank.svg)](https://make.fun/bounty/boost-x-daily-20261225-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261225-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261225-2000/jink8904/makefun-boost-x-20261225/reward.svg)](https://make.fun/bounty/boost-x-daily-20261225-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261225-2000)

Entry for the make.fun Boost X daily bounty: a handful of public X posts
quoting recent @makefunai updates, gathered here so anyone can check the
set at a glance. The links themselves live in `POSTS.json`, and `main.ts`
is a tiny guardrail that reads that file, refuses duplicates, blanks, or
anything that is not a proper web link, then prints the posts numbered
with a total count.

## Usage

Needs Node 22.18 or newer; no dependencies and no network calls.

```sh
node main.ts
```

That prints each recorded post on its own numbered line, followed by the
total. The list may hold one to four posts; anything outside that range
is rejected. To check a different list, pass its path as an argument:
`node main.ts path/to/list.json`.

## Posts

1. https://x.com/yanethbal/status/2136648672633123074
2. https://x.com/yanethbal/status/2136663991216996412
3. https://x.com/yanethbal/status/2136679005202120865
4. https://x.com/yanethbal/status/2136683922012647534
