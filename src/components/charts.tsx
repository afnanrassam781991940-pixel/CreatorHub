import { useMemo } from 'react';

type Point = { label: string; value: number };

export function BarChart({
  data,
  color = '#7a3fc4',
  height = 200,
  formatValue,
}: {
  data: Point[];
  color?: string;
  height?: number;
  formatValue?: (v: number) => string;
}) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div>
      <div className="flex items-end gap-2 sm:gap-4" style={{ height }}>
        {data.map((d) => (
          <div key={d.label} className="group relative flex h-full flex-1 flex-col justify-end">
            <div
              className="absolute -top-1 left-1/2 z-10 hidden -translate-x-1/2 whitespace-nowrap rounded-md bg-navy-950 px-2 py-1 text-[11px] font-medium text-white group-hover:block"
            >
              {formatValue ? formatValue(d.value) : d.value}
            </div>
            <div
              className="w-full rounded-t-md transition-all duration-300 group-hover:opacity-80"
              style={{
                height: `${Math.max((d.value / max) * 100, 2)}%`,
                backgroundColor: color,
              }}
            />
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-2 sm:gap-4">
        {data.map((d) => (
          <div
            key={d.label}
            className="flex-1 truncate text-center text-[11px] font-medium text-slate-500"
          >
            {d.label}
          </div>
        ))}
      </div>
    </div>
  );
}

export function HBarList({
  data,
  formatValue,
  colors = ['#7a3fc4', '#a37be3', '#bfa1ee', '#405b8b', '#7491bd', '#a3b6d6'],
}: {
  data: { label: string; value: number }[];
  formatValue?: (v: number) => string;
  colors?: string[];
}) {
  const total = useMemo(() => data.reduce((a, d) => a + d.value, 0), [data]);
  return (
    <div className="space-y-4">
      {data.map((d, i) => (
        <div key={d.label}>
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="font-medium text-navy-900">{d.label}</span>
            <span className="text-slate-500">
              {formatValue ? formatValue(d.value) : d.value}
              {total > 0 && (
                <span className="ml-2 text-slate-400">
                  {Math.round((d.value / total) * 100)}%
                </span>
              )}
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${total > 0 ? (d.value / total) * 100 : 0}%`,
                backgroundColor: colors[i % colors.length],
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export function DonutChart({
  data,
  size = 160,
  formatValue,
}: {
  data: { label: string; value: number }[];
  size?: number;
  formatValue?: (v: number) => string;
}) {
  const colors = ['#7a3fc4', '#34d399', '#f59e0b', '#60a5fa', '#f472b6'];
  const total = data.reduce((a, d) => a + d.value, 0);
  const radius = size / 2 - 12;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row sm:gap-8">
      <svg width={size} height={size} className="shrink-0 -rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#f1f5f9" strokeWidth={20} />
        {total > 0 &&
          data.map((d, i) => {
            const frac = d.value / total;
            const dash = frac * circumference;
            const el = (
              <circle
                key={d.label}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={colors[i % colors.length]}
                strokeWidth={20}
                strokeDasharray={`${dash} ${circumference - dash}`}
                strokeDashoffset={-offset}
                strokeLinecap="butt"
              />
            );
            offset += dash;
            return el;
          })}
        <text
          x="50%"
          y="50%"
          textAnchor="middle"
          dominantBaseline="central"
          className="rotate-90 fill-navy-950 text-sm font-semibold"
          style={{ transformOrigin: 'center' }}
        >
          {formatValue ? formatValue(total) : total}
        </text>
      </svg>
      <div className="space-y-2">
        {data.map((d, i) => (
          <div key={d.label} className="flex items-center gap-2 text-xs">
            <span
              className="h-2.5 w-2.5 rounded-sm"
              style={{ backgroundColor: colors[i % colors.length] }}
            />
            <span className="font-medium text-navy-900">{d.label}</span>
            <span className="text-slate-500">
              {formatValue ? formatValue(d.value) : d.value} ·{' '}
              {total > 0 ? Math.round((d.value / total) * 100) : 0}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
