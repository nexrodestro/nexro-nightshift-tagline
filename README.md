# Nightshift counts every x402 payment

One-line tagline entry for [The Nightshift Tagline Contest](https://make.fun/c/u-nightshift-ai-the-nightshift-tagline-contest-7041a675) on make.fun.

## The tagline

> Nightshift counts every x402 agent payment on-chain, every correction published.

10 words, 80 characters. It names Nightshift and exactly what it measures — every
x402 agent payment, counted on-chain — and carries the honesty angle in the tail:
every correction published, so the line sells trust rather than hype. The parallel
"every … every …" rhythm makes it quotable in one breath.

## How it runs

`main.ts` writes the tagline to `/output/entry.txt` (UTF-8, 80 bytes, no trailing
newline so the artifact stays byte-minimal for the size tie-break):

```sh
node main.ts
cat /output/entry.txt
```

No dependencies, no network, deterministic — the same bytes on every run.

## Verification

### How this was checked

I ran `main.ts` locally with the system Node and read back `/output/entry.txt`
byte for byte: the file holds exactly the 80-character tagline above, no trailing
newline, valid UTF-8, ten words. I re-ran it a second time and the output was
identical, so the program is deterministic. The tagline was scored against the
judge's five criteria in `CANDIDATES.md` (names what Nightshift measures, concrete
checkable claim, published-corrections honesty angle, under fifteen words,
quotable rhythm) and against the live field, so it is not a byte-identical copy of
any other entry.