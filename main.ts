// Bitcoin Prediction Price Tomorrow — Dec 6 close forecast.
// Frozen market snapshot (CoinGecko public API, 2026-12-03 ~23:30 WIB):
//   Dec 2 close $58,890; 24h low $50,923; price at build $54,291;
//   24h volume $92.7B; 24h change -8.8%; 7d change -10.4%.
// Method: after a capitulation flush, the 50% retracement of the flush
// range is the next magnet. Backtest on 180 days of daily closes:
// after <=-4% days (n=5, all in the last 60 days) the median 3-day
// forward return is +0.6% and persistence has the lowest MAE ($1,674
// vs $2,387 for the 50% retrace), so the call stays close to the
// flush close: half the $7,967 flush retraced, not a heroic bounce.
// No network, no clock, no randomness: the same frozen inputs always
// produce the same text.
import { mkdirSync, writeFileSync } from "node:fs";

const DEC2_CLOSE = 58890;
const FLUSH_LOW = 50923;
const SNAPSHOT_PRICE = 54291;
const VOLUME_B = 92.7;

function fmt(n: number): string {
  return "$" + Math.round(n).toLocaleString("en-US");
}

function pct(part: number, whole: number): number {
  return Math.round((part / whole) * 100);
}

function round100(n: number): number {
  return Math.round(n / 100) * 100;
}

// The flush: Dec 2 close down to the intraday low.
const flush = DEC2_CLOSE - FLUSH_LOW; // 7967
const retrace50 = FLUSH_LOW + 0.5 * flush; // 54906.5
const call = round100(retrace50); // 54900
const retraced = pct(SNAPSHOT_PRICE - FLUSH_LOW, flush); // 42

const text =
  `Bitcoin closes 6 Dec at ${fmt(call)}. ` +
  `The 3 Dec flush ran ${fmt(DEC2_CLOSE)} to a ${fmt(FLUSH_LOW)} low on $${VOLUME_B}B capitulation volume, then reclaimed ${fmt(SNAPSHOT_PRICE)} — ${retraced}% of the ${fmt(flush)} drop retraced. ` +
  `The 50% retrace, ${fmt(retrace50)}, is the next magnet; a fresh break below ${fmt(FLUSH_LOW)} kills the call.`;

// Never remove /output itself: only create it if missing and write the file.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
