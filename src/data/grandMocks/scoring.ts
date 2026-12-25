// Estimates NEET Physics-only percentile and All India Rank range
// based on historical NEET Physics score trends (out of 180 marks, ~23L candidates).

export interface PhysicsRankEstimate {
  percentile: number;
  rankRange: string;
}

const SCORE_BANDS: {
  min: number;
  max: number;
  pMin: number;
  pMax: number;
  rBest: number;
  rWorst: number;
}[] = [
  { min: 175, max: 180, pMin: 99.94, pMax: 99.99, rBest: 1, rWorst: 1400 },
  { min: 165, max: 174, pMin: 99.65, pMax: 99.93, rBest: 1400, rWorst: 8200 },
  { min: 155, max: 164, pMin: 99.0, pMax: 99.64, rBest: 8200, rWorst: 23000 },
  { min: 145, max: 154, pMin: 97.9, pMax: 98.99, rBest: 23000, rWorst: 49000 },
  { min: 135, max: 144, pMin: 96.2, pMax: 97.89, rBest: 49000, rWorst: 88000 },
  { min: 120, max: 134, pMin: 92.8, pMax: 96.19, rBest: 88000, rWorst: 165000 },
  { min: 105, max: 119, pMin: 87.5, pMax: 92.79, rBest: 165000, rWorst: 290000 },
  { min: 90, max: 104, pMin: 80.0, pMax: 87.49, rBest: 290000, rWorst: 460000 },
  { min: 70, max: 89, pMin: 68.0, pMax: 79.99, rBest: 460000, rWorst: 740000 },
  { min: 50, max: 69, pMin: 52.0, pMax: 67.99, rBest: 740000, rWorst: 1100000 },
  { min: 25, max: 49, pMin: 30.0, pMax: 51.99, rBest: 1100000, rWorst: 1600000 },
  { min: -45, max: 24, pMin: 1.0, pMax: 29.99, rBest: 1600000, rWorst: 2300000 }
];

function formatIndianRank(n: number): string {
  return n.toLocaleString('en-IN');
}

export function estimatePhysicsPercentileAndRank(score: number): PhysicsRankEstimate {
  const clamped = Math.max(-45, Math.min(180, score));
  const band = SCORE_BANDS.find((b) => clamped >= b.min && clamped <= b.max) ?? SCORE_BANDS[SCORE_BANDS.length - 1];
  const span = Math.max(1, band.max - band.min);
  const ratio = (clamped - band.min) / span;

  const percentile = Number((band.pMin + ratio * (band.pMax - band.pMin)).toFixed(2));
  const midRank = Math.round(band.rWorst - ratio * (band.rWorst - band.rBest));
  const pad = Math.max(250, Math.round(midRank * 0.14));
  const low = Math.max(1, midRank - pad);
  const high = Math.min(2350000, midRank + pad);

  return {
    percentile,
    rankRange: `${formatIndianRank(low)} – ${formatIndianRank(high)}`
  };
}

export function formatDuration(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}
