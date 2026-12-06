interface WaveBucket {
  opacity: number;
  pathData: string;
}

export interface CornerDotWaveProps {
  position: "top-start" | "bottom-end";
  className?: string;
}

const VIEWBOX_WIDTH = 560;
const VIEWBOX_HEIGHT = 360;
const GRID_SPACING = 16.5;
const OPACITY_BUCKETS = [0.1, 0.17, 0.24, 0.32, 0.41, 0.5] as const;

const POSITION_CLASSES: Record<CornerDotWaveProps["position"], string> = {
  "top-start": "top-0 start-0 rtl:-scale-x-100",
  "bottom-end": "end-0 bottom-0 rotate-180 rtl:-scale-x-100",
};

/** Precomputes 6 opacity-bucketed SVG paths (instead of ~320 <circle> nodes) for identical visuals. */
function buildWaveBuckets(): readonly WaveBucket[] {
  const bucketPaths = OPACITY_BUCKETS.map(() => [] as string[]);

  for (let row = -2; row <= 20; row += 1) {
    for (let col = -1; col <= 33; col += 1) {
      const wavePhase = col * 0.34 - row * 0.22;
      const cx =
        8 + col * GRID_SPACING + Math.cos(row * 0.28 + col * 0.12) * 5.2;
      const cy =
        10 +
        row * GRID_SPACING +
        Math.sin(wavePhase) * 18.5 +
        Math.cos(col * 0.17 + row * 0.15) * 7.5;

      if (cx < -2 || cy < -2 || cx > VIEWBOX_WIDTH || cy > VIEWBOX_HEIGHT) {
        continue;
      }

      const edgeWave = 0.075 * Math.sin(col * 0.34 + row * 0.18);
      const normDist =
        Math.pow(Math.max(0, cx) / 515, 1.08) +
        Math.pow(Math.max(0, cy) / 330, 1.08) +
        edgeWave;

      if (normDist >= 1) {
        continue;
      }

      const cornerFade = Math.pow(1 - Math.max(0, normDist), 1.35);
      const ridge = 0.52 + 0.48 * Math.sin(wavePhase + 0.55);
      const strength = cornerFade * (0.56 + 0.44 * ridge);

      if (strength < 0.06) {
        continue;
      }

      const r = Number((0.85 + strength * 1.9).toFixed(2));
      const d = Number((r * 2).toFixed(2));
      const startX = (cx - r).toFixed(1);
      const centerY = cy.toFixed(1);
      const bucketIdx = Math.min(
        OPACITY_BUCKETS.length - 1,
        Math.floor(strength * OPACITY_BUCKETS.length)
      );
      bucketPaths[bucketIdx]?.push(
        `M${startX},${centerY}a${r},${r} 0 1,0 ${d},0a${r},${r} 0 1,0 -${d},0`
      );
    }
  }

  return OPACITY_BUCKETS.map((opacity, index) => ({
    opacity,
    pathData: bucketPaths[index]?.join("") ?? "",
  })).filter((bucket) => bucket.pathData.length > 0);
}

const WAVE_BUCKETS = buildWaveBuckets();

/** Decorative wave-form corner halftone dot texture rendered strictly via design tokens. */
export function CornerDotWave({ position, className }: CornerDotWaveProps) {
  const classes = [
    "pointer-events-none select-none absolute h-auto w-[230px] text-gold-text [contain:layout_paint_style] sm:w-[360px] lg:w-[500px] xl:w-[560px]",
    POSITION_CLASSES[position],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
      fill="none"
      className={classes}
    >
      {WAVE_BUCKETS.map((bucket) => (
        <path
          key={bucket.opacity}
          d={bucket.pathData}
          fill="currentColor"
          fillOpacity={bucket.opacity}
        />
      ))}
    </svg>
  );
}
