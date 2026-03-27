const networkSvg = `
<svg width="100%" height="100%" viewBox="0 0 900 300" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
  <g stroke="white" stroke-opacity="0.035" fill="none">
    <circle cx="80" cy="60" r="2.5" fill="white" fill-opacity="0.04" stroke="none"/>
    <circle cx="220" cy="140" r="2" fill="white" fill-opacity="0.035" stroke="none"/>
    <circle cx="380" cy="50" r="2.5" fill="white" fill-opacity="0.04" stroke="none"/>
    <circle cx="500" cy="180" r="2" fill="white" fill-opacity="0.035" stroke="none"/>
    <circle cx="650" cy="80" r="3" fill="white" fill-opacity="0.04" stroke="none"/>
    <circle cx="780" cy="160" r="2" fill="white" fill-opacity="0.035" stroke="none"/>
    <circle cx="860" cy="40" r="2.5" fill="white" fill-opacity="0.04" stroke="none"/>
    <circle cx="140" cy="230" r="2" fill="white" fill-opacity="0.035" stroke="none"/>
    <circle cx="320" cy="260" r="2.5" fill="white" fill-opacity="0.04" stroke="none"/>
    <circle cx="560" cy="240" r="2" fill="white" fill-opacity="0.035" stroke="none"/>
    <circle cx="720" cy="270" r="2.5" fill="white" fill-opacity="0.04" stroke="none"/>
    <circle cx="450" cy="120" r="2" fill="white" fill-opacity="0.03" stroke="none"/>
    <line x1="80" y1="60" x2="220" y2="140" stroke-width="0.7"/>
    <line x1="220" y1="140" x2="380" y2="50" stroke-width="0.7"/>
    <line x1="380" y1="50" x2="500" y2="180" stroke-width="0.7"/>
    <line x1="500" y1="180" x2="650" y2="80" stroke-width="0.7"/>
    <line x1="650" y1="80" x2="780" y2="160" stroke-width="0.7"/>
    <line x1="780" y1="160" x2="860" y2="40" stroke-width="0.7"/>
    <line x1="80" y1="60" x2="140" y2="230" stroke-width="0.7"/>
    <line x1="220" y1="140" x2="140" y2="230" stroke-width="0.7"/>
    <line x1="220" y1="140" x2="320" y2="260" stroke-width="0.7"/>
    <line x1="380" y1="50" x2="320" y2="260" stroke-width="0.7"/>
    <line x1="500" y1="180" x2="560" y2="240" stroke-width="0.7"/>
    <line x1="650" y1="80" x2="560" y2="240" stroke-width="0.7"/>
    <line x1="780" y1="160" x2="720" y2="270" stroke-width="0.7"/>
    <line x1="650" y1="80" x2="720" y2="270" stroke-width="0.7"/>
    <line x1="220" y1="140" x2="450" y2="120" stroke-width="0.5"/>
    <line x1="450" y1="120" x2="500" y2="180" stroke-width="0.5"/>
    <line x1="380" y1="50" x2="450" y2="120" stroke-width="0.5"/>
  </g>
</svg>
`;

export default function NetworkTextureBg() {
  return (
    <div
      className="absolute inset-0 pointer-events-none"
      dangerouslySetInnerHTML={{ __html: networkSvg }}
      aria-hidden="true"
    />
  );
}
