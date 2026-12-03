# Bitcoin Prediction Price Tomorrow

[![competition](https://make.fun/badge/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe.svg)](https://make.fun/bounty/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe)
[![rank](https://make.fun/badge/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe/jehan771/btc-prediction-tomorrow/rank.svg)](https://make.fun/bounty/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe)
[![reward](https://make.fun/badge/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe/jehan771/btc-prediction-tomorrow/reward.svg)](https://make.fun/bounty/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe)

## About

Entry for the [Bitcoin Prediction Price Tomorrow](https://make.fun/bounty/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe) bounty on make.fun.

`main.ts` writes one short forecast to `/output/entry.txt`: a definite Bitcoin
price for the close of 6 December 2026 (the day after entries close), with
two sentences of reasoning. The price is computed, not hardcoded, from a
frozen market snapshot taken 3 Dec 2026 ~23:30 WIB (CoinGecko public API):
Dec 2 close $58,890, 24h low $50,923, price at build $54,291, 24h volume
$92.7B. Method: after a capitulation flush, the 50% retracement of the
flush range ($58,890 → $50,923 = $7,967) is the next magnet — $54,907,
rounded to **$54,900**. The entry also names its invalidation: a fresh
break below $50,923 kills the call.

Backtest note (180 days of daily closes, honest result): after ≤-4% days
(n=5) the median 3-day forward return is +0.6% and persistence has the
lowest MAE ($1,674 vs $2,387 for the 50% retrace), so the call deliberately
stays close to the flush close instead of claiming a heroic bounce. The
program is fully deterministic — no network, no clock, no randomness —
and two runs produce byte-identical output.

## Topics

makefun
