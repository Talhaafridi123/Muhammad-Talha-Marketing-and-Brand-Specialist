import { useState } from 'react';

interface AdsSeriesPoint {
  label: string;
  clicks: number;
  impressions: number;
  conversions: number;
}

export function TrafficAdsChart({ series }: { series: readonly AdsSeriesPoint[] }) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const w = 520;
  const h = 155;
  const padX = 24;
  const padY = 18;
  const innerW = w - padX * 2;
  const innerH = h - padY * 2;

  const toPoints = (key: 'clicks' | 'impressions' | 'conversions') =>
    series.map((d, i) => {
      const x = padX + (i / Math.max(series.length - 1, 1)) * innerW;
      const y = padY + innerH - (d[key] / 105) * innerH;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });

  const activePoint = hoveredIdx !== null ? series[hoveredIdx] : null;

  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label="Paid ads clicks, impressions, and conversions trend chart"
      >
        {[0, 0.33, 0.66, 1].map((t) => {
          const y = padY + innerH * t;
          return (
            <line
              key={t}
              x1={padX}
              x2={w - padX}
              y1={y}
              y2={y}
              stroke="rgba(10, 9, 18, 0.08)"
              strokeDasharray="3 4"
            />
          );
        })}

        <polyline
          fill="none"
          stroke="#7000C8"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={toPoints('clicks').join(' ')}
        />
        <polyline
          fill="none"
          stroke="#C040F0"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={toPoints('impressions').join(' ')}
        />
        <polyline
          fill="none"
          stroke="#0A0912"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="4 3"
          points={toPoints('conversions').join(' ')}
        />

        {series.map((d, i) => {
          const x = padX + (i / Math.max(series.length - 1, 1)) * innerW;
          const yClick = padY + innerH - (d.clicks / 105) * innerH;
          const isHovered = hoveredIdx === i;
          return (
            <g
              key={d.label}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="cursor-pointer"
            >
              <rect x={x - 24} y={0} width={48} height={h} fill="transparent" />
              {isHovered && (
                <line x1={x} x2={x} y1={padY} y2={h - padY} stroke="rgba(112,0,200,0.35)" strokeWidth="1" />
              )}
              <circle
                cx={x}
                cy={yClick}
                r={isHovered ? 5 : 3}
                fill={isHovered ? '#C040F0' : '#7000C8'}
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
              <text
                x={x}
                y={h - 2}
                textAnchor="middle"
                fontSize="10"
                fill="rgba(10, 9, 18, 0.55)"
                className="font-mono-num"
              >
                {d.label}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#0A0912]/70">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-0.5 bg-[#7000C8] inline-block" /> Clicks
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-0.5 bg-[#C040F0] inline-block" /> Impressions
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-0.5 border-t border-dashed border-[#0A0912] inline-block" /> Conversions
          </span>
        </div>
        {activePoint ? (
          <span className="font-mono-num text-[#7000C8] font-medium">
            {activePoint.label}: idx {activePoint.clicks} clicks · {activePoint.conversions} conv
          </span>
        ) : (
          <span className="text-[#0A0912]/50">Hover chart to inspect trend</span>
        )}
      </div>
    </div>
  );
}

interface ColdEmailChartProps {
  bars: number[];
  replies: number[];
  labels: string[];
  compact?: boolean;
}

export function ColdEmailChart({ bars, replies, labels, compact = false }: ColdEmailChartProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const w = 640;
  const h = compact ? 150 : 210;
  const padX = 28;
  const padTop = 18;
  const padBot = 26;
  const innerW = w - padX * 2;
  const innerH = h - padTop - padBot;
  const slotW = innerW / bars.length;

  const lineCoords = replies.map((val, i) => {
    const x = padX + slotW * i + slotW / 2;
    const y = padTop + innerH - (val / 100) * innerH;
    return { x, y };
  });

  const areaPath =
    `M ${lineCoords[0].x} ${padTop + innerH} ` +
    lineCoords.map((p) => `L ${p.x} ${p.y}`).join(' ') +
    ` L ${lineCoords[lineCoords.length - 1].x} ${padTop + innerH} Z`;

  const polylineStr = lineCoords.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="w-full h-auto"
        role="img"
        aria-label="Cold email campaign volume and reply activity chart"
      >
        <defs>
          <linearGradient id="emailBarGrad" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#7000C8" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#8828D0" stopOpacity="0.65" />
          </linearGradient>
          <linearGradient id="emailReplyArea" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#C040F0" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#C040F0" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {[0, 0.5, 1].map((t) => (
          <line
            key={t}
            x1={padX}
            x2={w - padX}
            y1={padTop + innerH * t}
            y2={padTop + innerH * t}
            stroke="rgba(10, 9, 18, 0.08)"
          />
        ))}

        {bars.map((val, i) => {
          const barH = (val / 100) * innerH;
          const barW = Math.max(slotW * 0.54, 10);
          const x = padX + slotW * i + (slotW - barW) / 2;
          const y = padTop + innerH - barH;
          const active = hoveredIdx === i;
          return (
            <g
              key={`${labels[i]}-${i}`}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="cursor-pointer"
            >
              <rect
                x={x}
                y={y}
                width={barW}
                height={barH}
                rx="4"
                fill="url(#emailBarGrad)"
                opacity={hoveredIdx === null || active ? 1 : 0.45}
              />
              {(i % 2 === 0 || !compact) && (
                <text
                  x={padX + slotW * i + slotW / 2}
                  y={h - 6}
                  textAnchor="middle"
                  fontSize={compact ? 9 : 10}
                  fill="rgba(10, 9, 18, 0.55)"
                  className="font-mono-num"
                >
                  {labels[i]}
                </text>
              )}
            </g>
          );
        })}

        <path d={areaPath} fill="url(#emailReplyArea)" pointerEvents="none" />
        <polyline
          points={polylineStr}
          fill="none"
          stroke="#C040F0"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          pointerEvents="none"
        />

        {lineCoords.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={hoveredIdx === i ? 4.5 : 2.5}
            fill="#C040F0"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            pointerEvents="none"
          />
        ))}
      </svg>

      {hoveredIdx !== null && (
        <div className="mt-1 flex items-center justify-between text-[11px] font-mono-num text-[#7000C8] px-1">
          <span>Period: {labels[hoveredIdx]}</span>
          <span>
            Sent Index: {bars[hoveredIdx]} · Reply Velocity: {replies[hoveredIdx]}
          </span>
        </div>
      )}
    </div>
  );
}

export function LeadsConversionsMiniChart() {
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const vals = [36, 52, 46, 68, 74, 88, 62];
  return (
    <div className="flex items-end gap-2 h-24 pt-2">
      {vals.map((v, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
          <div
            className="w-full rounded-t-md transition-all duration-300"
            style={{
              height: `${v}%`,
              background: i === 5 ? 'linear-gradient(180deg, #C040F0 0%, #7000C8 100%)' : 'rgba(136, 40, 208, 0.22)',
            }}
          />
          <span className="text-[10px] font-mono-num text-[#0A0912]/55">{days[i]}</span>
        </div>
      ))}
    </div>
  );
}
