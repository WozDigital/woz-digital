const NAVY = '#001A57';
const CREAM = '#FAFBF3';

export function GradientNavyToCream({ height = 128 }: { height?: number }) {
  return (
    <div
      style={{
        height,
        background: `linear-gradient(to bottom, ${NAVY}, ${CREAM})`,
        flexShrink: 0,
      }}
    />
  );
}

export function GradientCreamToNavy({ height = 128 }: { height?: number }) {
  return (
    <div
      style={{
        height,
        background: `linear-gradient(to bottom, ${CREAM}, ${NAVY})`,
        flexShrink: 0,
      }}
    />
  );
}

export function WaveNavyToCream() {
  return (
    <div
      className="overflow-hidden relative"
      style={{ background: NAVY, height: 80, flexShrink: 0, marginBottom: -1 }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="w-full h-full block"
      >
        <path
          d="M0,40 C200,72 400,8 720,36 C1040,64 1240,4 1440,40 L1440,80 L0,80 Z"
          fill={CREAM}
        />
      </svg>
    </div>
  );
}

export function WaveCreamToNavy() {
  return (
    <div
      className="overflow-hidden"
      style={{ background: CREAM, height: 80, flexShrink: 0 }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="w-full h-full block"
      >
        <path
          d="M0,40 C200,8 400,72 720,44 C1040,16 1240,76 1440,40 L1440,80 L0,80 Z"
          fill={NAVY}
        />
      </svg>
    </div>
  );
}

export function DiagonalNavyToCream() {
  return (
    <div
      className="overflow-hidden"
      style={{ background: NAVY, height: 72, flexShrink: 0 }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="w-full h-full block"
      >
        <polygon points="0,72 1440,0 1440,72" fill={CREAM} />
      </svg>
    </div>
  );
}

export function DiagonalCreamToNavy() {
  return (
    <div
      className="overflow-hidden"
      style={{ background: CREAM, height: 72, flexShrink: 0 }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className="w-full h-full block"
      >
        <polygon points="0,0 1440,72 0,72" fill={NAVY} />
      </svg>
    </div>
  );
}

export function ArcNavyToCream() {
  return (
    <div
      className="overflow-hidden"
      style={{ background: NAVY, height: 80, flexShrink: 0 }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="w-full h-full block"
      >
        <path
          d="M0,60 Q720,0 1440,60 L1440,80 L0,80 Z"
          fill={CREAM}
        />
      </svg>
    </div>
  );
}

export function ArcCreamToNavy() {
  return (
    <div
      className="overflow-hidden"
      style={{ background: CREAM, height: 80, flexShrink: 0 }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="w-full h-full block"
      >
        <path
          d="M0,20 Q720,80 1440,20 L1440,0 L0,0 Z"
          fill={NAVY}
        />
      </svg>
    </div>
  );
}
