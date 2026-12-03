# One Emoji for Your Wallet Today

[![bounty](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9)
[![rank](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/maelaozera/one-emoji-wallet-20261203/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9)
[![reward](https://make.fun/badge/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9/maelaozera/one-emoji-wallet-20261203/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9)

Entry for the make.fun competition
[One Emoji for Your Wallet Today](https://make.fun/bounty/u-jackxyz72-one-emoji-for-your-wallet-today-7a088af9)
($2, winner takes all).

## The entry

🫠

One emoji: the melting face. No words, no letters, no numbers — just a
wallet quietly melting away.

## Why this emoji

Portfolios rarely die in one dramatic crash. They melt: a percent here, a
fee there, a dip that never bounces back. The melting face is that slow
bleed, exactly — resigned, self-aware, and funny in the way only a trader
watching their balance evaporate can be. It is instantly understood with
no explanation, and it says the same pain as the obvious picks (money
flying away, a crying face) in a fresher, sharper way.

## How it works

`main.ts` is a small Node program that uses only the standard library. When
it runs, it writes exactly one emoji — U+1FAE0 MELTING FACE, four bytes in
UTF-8, no trailing newline — to `/output/entry.txt` (or to the directory
given by `MAKEFUN_OUTPUT_DIR` when set), creating the destination folder if
it does not exist yet. After writing, it reads the file back and refuses to
finish if the content is anything other than that single emoji.

## Run it

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
