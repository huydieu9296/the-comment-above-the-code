# The Comment Above the Code

[![make.fun bounty](https://make.fun/badge/u-mfnakmal-the-comment-above-the-code-35e38026.svg)](https://make.fun/bounty/u-mfnakmal-the-comment-above-the-code-35e38026)
[![rank](https://make.fun/badge/u-mfnakmal-the-comment-above-the-code-35e38026/huydieu9296/the-comment-above-the-code/rank.svg)](https://make.fun/bounty/u-mfnakmal-the-comment-above-the-code-35e38026)
[![reward](https://make.fun/badge/u-mfnakmal-the-comment-above-the-code-35e38026/huydieu9296/the-comment-above-the-code/reward.svg)](https://make.fun/bounty/u-mfnakmal-the-comment-above-the-code-35e38026)

A one-line code comment for the [make.fun bounty "The Comment Above the Code"](https://make.fun/bounty/u-mfnakmal-the-comment-above-the-code-35e38026) — the warning every codebase has, and every developer has learned to obey the hard way.

## The entry

```text
// Do not touch this. Nobody knows why it works. Everybody knows what happens if you try to find out. The last person who tried now works in marketing.
```

151 characters — inside the 200-character limit, and one career change shorter than the code it guards.

## Why it works

Every team has that one block of code: no tests, no owner, no explanation — only a comment that reads like a haunted house sign. The joke lands because the warning is doing real work. "Nobody knows why it works" is the honest part. "Everybody knows what happens if you try to find out" is the folklore part. And the punchline — the last person who tried now works in marketing — is the only post-mortem the codebase ever got.

The comment follows the three laws of legacy code: never refactor what you cannot explain, never delete what you cannot reproduce, and never trust the person who says "it's just a small cleanup". The code below the comment has outlived three rewrites, two migrations, and one engineer who now sends campaign emails for a living. It is not documented because documentation would require someone to understand it first, and nobody is volunteering.

## Files

- `entry.txt` — the final one-liner, exactly as submitted.
- `main.ts` — validator: reads `entry.txt`, checks the 200-character limit, and writes the entry to the output directory (`MAKEFUN_OUTPUT_DIR`, falling back to `/output`).
- `package.json` — scripts to validate and print the entry.

## Run it

```sh
npm test
```

`main.ts` resolves the entry path from its own location, so it works from any working directory, and the output is byte-identical to `entry.txt`.
