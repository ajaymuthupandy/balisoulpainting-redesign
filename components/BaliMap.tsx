// Simplified Bali coastline from real coordinates (lon, lat), projected to an SVG box.
const coast: [number, number][] = [
  [114.44, -8.16], [114.52, -8.13], [114.7, -8.15], [114.9, -8.17], [115.09, -8.11],
  [115.25, -8.06], [115.4, -8.12], [115.55, -8.22], [115.62, -8.3], [115.71, -8.37],
  [115.68, -8.45], [115.6, -8.5], [115.5, -8.54], [115.38, -8.58], [115.27, -8.68],
  [115.23, -8.74], [115.24, -8.8], [115.16, -8.85], [115.08, -8.82], [115.12, -8.76],
  [115.16, -8.72], [115.13, -8.66], [115.08, -8.62], [114.95, -8.55], [114.8, -8.45],
  [114.62, -8.39], [114.48, -8.29], [114.43, -8.2],
];
const k = 100;
const px = (lon: number) => +((lon - 114.38) * k).toFixed(1);
const py = (lat: number) => +((-lat - 8.02) * k).toFixed(1);
const d = "M" + coast.map(([lo, la]) => `${px(lo)} ${py(la)}`).join(" L") + " Z";
const ubud = { x: px(115.265), y: py(-8.507) };

export default function BaliMap() {
  return (
    <svg className="bali-map" viewBox="0 0 140 90" role="img" aria-label="Map of Bali with Ubud marked">
      <path d={d} fill="currentColor" opacity="0.92" />
      <circle className="bali-map__ring" cx={ubud.x} cy={ubud.y} r="5" />
      <circle cx={ubud.x} cy={ubud.y} r="2.6" fill="#212121" />
      <text x={ubud.x + 5} y={ubud.y - 6} fill="#212121" fontSize="6.5" fontWeight="700">
        Ubud
      </text>
    </svg>
  );
}
