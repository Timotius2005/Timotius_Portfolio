import { useEffect, useRef, useState } from 'react';

interface Metric {
  label: string;
  unit: string;
  color: string;
  min: number;
  max: number;
  step: number;
  decimals: number;
}

const METRICS: Metric[] = [
  { label: 'CPU USAGE', unit: '%', color: '#4ec9b0', min: 15, max: 98, step: 6, decimals: 0 },
  { label: 'MEMORY', unit: '%', color: '#569cd6', min: 30, max: 92, step: 4, decimals: 0 },
  { label: 'FPS', unit: '', color: '#dcdcaa', min: 45, max: 165, step: 10, decimals: 0 },
  { label: 'PACKET LOSS', unit: '%', color: '#f14c4c', min: 0, max: 9, step: 1.5, decimals: 1 },
];

const HISTORY_LENGTH = 30;
const TICK_MS = 400;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function useTelemetry(metric: Metric) {
  const [history, setHistory] = useState<number[]>(() => {
    const start = (metric.min + metric.max) / 2;
    return Array.from({ length: HISTORY_LENGTH }, () => start);
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setHistory(prev => {
        const last = prev[prev.length - 1];
        const next = clamp(last + (Math.random() - 0.5) * metric.step * 2, metric.min, metric.max);
        return [...prev.slice(1), next];
      });
    }, TICK_MS);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return history;
}

function Sparkline({ data, color, min, max }: { data: number[]; color: string; min: number; max: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const width = 200;
  const height = 40;

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    ctx.clearRect(0, 0, width, height);

    const points = data.map((val, i) => {
      const x = (i / (data.length - 1)) * width;
      const norm = (val - min) / (max - min);
      const y = height - norm * (height - 4) - 2;
      return [x, y];
    });

    ctx.beginPath();
    points.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();
    ctx.fillStyle = `${color}22`;
    ctx.fill();

    ctx.beginPath();
    points.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }, [data, color, min, max]);

  return <canvas ref={canvasRef} width={width} height={height} />;
}

function StatBlock({ metric }: { metric: Metric }) {
  const history = useTelemetry(metric);
  const current = history[history.length - 1];

  return (
    <div className="mb-5">
      <div className="flex items-baseline justify-between mb-1">
        <span className="text-[11px] tracking-widest" style={{ color: metric.color, opacity: 0.85 }}>
          {metric.label}
        </span>
        <span className="font-mono text-sm font-bold" style={{ color: metric.color }}>
          {current.toFixed(metric.decimals)}{metric.unit}
        </span>
      </div>
      <Sparkline data={history} color={metric.color} min={metric.min} max={metric.max} />
    </div>
  );
}

const SystemStatsPanel = () => {
  return (
    <div
      className="absolute right-6 md:right-12 top-1/2 -translate-y-1/2 w-[220px] p-4 rounded"
      style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}
    >
      {METRICS.map(metric => (
        <StatBlock key={metric.label} metric={metric} />
      ))}
    </div>
  );
};

export default SystemStatsPanel;
