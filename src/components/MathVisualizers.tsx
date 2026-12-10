import React, { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { VisualizerKind } from '../data/presentationData';

interface MathVisualizerProps {
  kind: VisualizerKind;
}

const W = 520;
const H = 330;

// 1. Limit Visualizer: lim(x -> 0) sin(k*x)/x = k
const LimitVisualizer: React.FC = () => {
  const [k, setK] = useState<number>(2.5);
  const [delta, setDelta] = useState<number>(0.45);

  const fn = (x: number) => (Math.abs(x) < 1e-5 ? k : Math.sin(k * x) / x);

  const xMin = -5;
  const xMax = 5;
  const yMin = -1.5;
  const yMax = 5.5;

  const toSvgX = (x: number) => ((x - xMin) / (xMax - xMin)) * (W - 60) + 40;
  const toSvgY = (y: number) => H - 30 - ((y - yMin) / (yMax - yMin)) * (H - 55);

  const pathData = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 240; i++) {
      const x = xMin + (i / 240) * (xMax - xMin);
      const y = fn(x);
      const sx = toSvgX(x);
      const sy = toSvgY(y);
      pts.push(`${i === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${sy.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [k]);

  const leftVal = fn(-delta);
  const rightVal = fn(delta);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-violet-200/80">Interaktiv Limit Modeli</p>
          <p className="font-mono text-sm font-semibold text-white tabular-nums">
            lim(x→0) sin({k.toFixed(1)}x)/x = {k.toFixed(1)}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setK(2.5);
            setDelta(0.45);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/20 transition-colors cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Tiklash
        </button>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full rounded-xl border border-white/15 bg-[#09061a]/75"
        role="img"
        aria-label="sin(kx)/x funksiyasining limit grafigi"
      >
        {/* Grid */}
        {[-4, -2, 0, 2, 4].map((gx) => (
          <line
            key={`gx-${gx}`}
            x1={toSvgX(gx)}
            y1={15}
            x2={toSvgX(gx)}
            y2={H - 25}
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1"
          />
        ))}
        {[0, 1, 2, 3, 4, 5].map((gy) => (
          <line
            key={`gy-${gy}`}
            x1={40}
            y1={toSvgY(gy)}
            x2={W - 20}
            y2={toSvgY(gy)}
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1"
          />
        ))}

        {/* Delta strip */}
        <rect
          x={toSvgX(-delta)}
          y={15}
          width={Math.max(2, toSvgX(delta) - toSvgX(-delta))}
          height={H - 40}
          fill="rgba(167, 139, 250, 0.16)"
        />

        {/* Axes */}
        <line x1={40} y1={toSvgY(0)} x2={W - 20} y2={toSvgY(0)} stroke="rgba(255,255,255,0.35)" strokeWidth="1.3" />
        <line x1={toSvgX(0)} y1={15} x2={toSvgX(0)} y2={H - 25} stroke="rgba(255,255,255,0.35)" strokeWidth="1.3" />

        {/* Limit horizontal line y = k */}
        <line
          x1={40}
          y1={toSvgY(k)}
          x2={W - 20}
          y2={toSvgY(k)}
          stroke="#fbbf24"
          strokeDasharray="5 4"
          strokeWidth="1.5"
        />

        {/* Function Curve */}
        <path d={pathData} fill="none" stroke="#38bdf8" strokeWidth="2.8" />

        {/* Approaching Points */}
        <circle cx={toSvgX(-delta)} cy={toSvgY(leftVal)} r="5" fill="#fbbf24" />
        <circle cx={toSvgX(delta)} cy={toSvgY(rightVal)} r="5" fill="#fbbf24" />

        {/* Open hole at x=0 */}
        <circle cx={toSvgX(0)} cy={toSvgY(k)} r="6" fill="#09061a" stroke="#f472b6" strokeWidth="2.5" />

        <text x={toSvgX(0) + 10} y={toSvgY(k) - 8} fill="#fbbf24" fontSize="12" fontFamily="JetBrains Mono">
          L = {k.toFixed(2)}
        </text>
      </svg>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 rounded-xl border border-white/10 bg-white/5 p-3">
          <div className="flex items-center justify-between text-xs text-slate-200">
            <span>Chastota koeffitsiyenti (k)</span>
            <span className="font-mono font-semibold text-amber-300 tabular-nums">{k.toFixed(1)}</span>
          </div>
          <input
            type="range"
            min="0.5"
            max="4.5"
            step="0.1"
            value={k}
            onChange={(e) => setK(parseFloat(e.target.value))}
            className="math-slider w-full"
          />
        </label>

        <label className="flex flex-col gap-1.5 rounded-xl border border-white/10 bg-white/5 p-3">
          <div className="flex items-center justify-between text-xs text-slate-200">
            <span>Yaqinlashuv masofasi (δ)</span>
            <span className="font-mono font-semibold text-cyan-300 tabular-nums">±{delta.toFixed(2)}</span>
          </div>
          <input
            type="range"
            min="0.05"
            max="1.5"
            step="0.05"
            value={delta}
            onChange={(e) => setDelta(parseFloat(e.target.value))}
            className="math-slider w-full"
          />
        </label>
      </div>

      <div className="grid grid-cols-3 gap-2 rounded-xl border border-white/10 bg-black/25 px-3 py-2.5 text-center font-mono text-xs tabular-nums">
        <div>
          <span className="block text-slate-400">Chapdan f(-δ)</span>
          <span className="font-semibold text-cyan-300">{leftVal.toFixed(4)}</span>
        </div>
        <div>
          <span className="block text-slate-400">Limit L</span>
          <span className="font-semibold text-amber-300">{k.toFixed(4)}</span>
        </div>
        <div>
          <span className="block text-slate-400">O‘ngdan f(+δ)</span>
          <span className="font-semibold text-cyan-300">{rightVal.toFixed(4)}</span>
        </div>
      </div>
    </div>
  );
};

// 2. Derivative Visualizer: Q(t) curve and live tangent line
const DerivativeVisualizer: React.FC = () => {
  const [x0, setX0] = useState<number>(2.0);

  // Hydro flow rate function: f(x) = 0.25*x^3 - 1.35*x^2 + 1.8*x + 2.5
  const f = (x: number) => 0.25 * x * x * x - 1.35 * x * x + 1.8 * x + 2.5;
  const df = (x: number) => 0.75 * x * x - 2.7 * x + 1.8;

  const xMin = -0.5;
  const xMax = 4.5;
  const yMin = 0;
  const yMax = 5.5;

  const toSvgX = (x: number) => ((x - xMin) / (xMax - xMin)) * (W - 60) + 40;
  const toSvgY = (y: number) => H - 30 - ((y - yMin) / (yMax - yMin)) * (H - 55);

  const curvePath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 180; i++) {
      const x = xMin + (i / 180) * (xMax - xMin);
      pts.push(`${i === 0 ? 'M' : 'L'} ${toSvgX(x).toFixed(1)} ${toSvgY(f(x)).toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  const y0 = f(x0);
  const slope = df(x0);
  const tx1 = Math.max(xMin, x0 - 1.3);
  const tx2 = Math.min(xMax, x0 + 1.3);
  const ty1 = y0 + slope * (tx1 - x0);
  const ty2 = y0 + slope * (tx2 - x0);

  const statusLabel =
    Math.abs(slope) < 0.12
      ? 'Ekstremum nuqta (Q′ ≈ 0)'
      : slope > 0
      ? "Oqim kuchaymoqda (Q′ > 0)"
      : "Oqim pasaymoqda (Q′ < 0)";

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-rose-200/80">Suv Sarfi Egri Chizig‘i va Urinma</p>
          <p className="font-mono text-sm font-semibold text-white tabular-nums">
            Q(t) = 0.25t³ - 1.35t² + 1.8t + 2.5
          </p>
        </div>
        <button
          type="button"
          onClick={() => setX0(2.0)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/20 transition-colors cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Tiklash
        </button>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full rounded-xl border border-white/15 bg-[#1b0710]/80"
        role="img"
        aria-label="Funksiya hosilasi va urinma to'g'ri chizig'i"
      >
        {[0, 1, 2, 3, 4].map((gx) => (
          <line
            key={`dx-${gx}`}
            x1={toSvgX(gx)}
            y1={15}
            x2={toSvgX(gx)}
            y2={H - 25}
            stroke="rgba(255,255,255,0.08)"
          />
        ))}
        {[1, 2, 3, 4, 5].map((gy) => (
          <line
            key={`dy-${gy}`}
            x1={40}
            y1={toSvgY(gy)}
            x2={W - 20}
            y2={toSvgY(gy)}
            stroke="rgba(255,255,255,0.08)"
          />
        ))}

        <line x1={40} y1={toSvgY(0)} x2={W - 20} y2={toSvgY(0)} stroke="rgba(255,255,255,0.35)" strokeWidth="1.3" />
        <line x1={toSvgX(0)} y1={15} x2={toSvgX(0)} y2={H - 25} stroke="rgba(255,255,255,0.35)" strokeWidth="1.3" />

        {/* Curve */}
        <path d={curvePath} fill="none" stroke="#fb7185" strokeWidth="3" />

        {/* Tangent Line */}
        <line
          x1={toSvgX(tx1)}
          y1={toSvgY(ty1)}
          x2={toSvgX(tx2)}
          y2={toSvgY(ty2)}
          stroke="#fbbf24"
          strokeWidth="2.4"
        />

        {/* Drop guide */}
        <line
          x1={toSvgX(x0)}
          y1={toSvgY(0)}
          x2={toSvgX(x0)}
          y2={toSvgY(y0)}
          stroke="rgba(251, 191, 36, 0.45)"
          strokeDasharray="4 4"
        />

        <circle cx={toSvgX(x0)} cy={toSvgY(y0)} r="6" fill="#fbbf24" stroke="#1b0710" strokeWidth="2" />
      </svg>

      <label className="flex flex-col gap-1.5 rounded-xl border border-white/10 bg-white/5 p-3">
        <div className="flex items-center justify-between text-xs text-slate-200">
          <span>Vaqt nuqtasi (t₀ soat)</span>
          <span className="font-mono font-semibold text-amber-300 tabular-nums">t₀ = {x0.toFixed(2)} s</span>
        </div>
        <input
          type="range"
          min="0.1"
          max="4.2"
          step="0.05"
          value={x0}
          onChange={(e) => setX0(parseFloat(e.target.value))}
          className="math-slider w-full"
        />
      </label>

      <div className="grid grid-cols-3 gap-2 rounded-xl border border-white/10 bg-black/25 px-3 py-2.5 text-center font-mono text-xs tabular-nums">
        <div>
          <span className="block text-slate-400">Suv sarfi Q(t₀)</span>
          <span className="font-semibold text-rose-300">{y0.toFixed(2)} m³/s</span>
        </div>
        <div>
          <span className="block text-slate-400">Hosila Q′(t₀)</span>
          <span className="font-semibold text-amber-300">{slope.toFixed(2)}</span>
        </div>
        <div>
          <span className="block text-slate-400">Holat</span>
          <span className="font-sans font-medium text-emerald-300">{statusLabel}</span>
        </div>
      </div>
    </div>
  );
};

// 3. Integral Visualizer: Riemann Sums & Hydro Reservoir Volume
const IntegralVisualizer: React.FC = () => {
  const [nRects, setNRects] = useState<number>(12);
  const [upperB, setUpperB] = useState<number>(4.0);

  // Q(t) = 1.4 + 1.1*sin(0.9*t) + 0.25*t
  const f = (t: number) => 1.4 + 1.1 * Math.sin(0.9 * t) + 0.25 * t;
  // Exact antiderivative: F(t) = 1.4*t - (1.1/0.9)*cos(0.9*t) + 0.125*t^2
  const F = (t: number) => 1.4 * t - (1.1 / 0.9) * Math.cos(0.9 * t) + 0.125 * t * t;

  const a = 0.4;
  const xMin = 0;
  const xMax = 5.0;
  const yMin = 0;
  const yMax = 4.2;

  const toSvgX = (x: number) => ((x - xMin) / (xMax - xMin)) * (W - 60) + 40;
  const toSvgY = (y: number) => H - 30 - ((y - yMin) / (yMax - yMin)) * (H - 55);

  const curvePath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 180; i++) {
      const x = xMin + (i / 180) * (xMax - xMin);
      pts.push(`${i === 0 ? 'M' : 'L'} ${toSvgX(x).toFixed(1)} ${toSvgY(f(x)).toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  const rects = useMemo(() => {
    const dx = (upperB - a) / nRects;
    let riemannSum = 0;
    const list = [];
    for (let i = 0; i < nRects; i++) {
      const xm = a + (i + 0.5) * dx;
      const val = f(xm);
      riemannSum += val * dx;
      list.push({
        x: toSvgX(a + i * dx),
        w: Math.max(1, toSvgX(a + (i + 1) * dx) - toSvgX(a + i * dx) - 1),
        y: toSvgY(val),
        h: toSvgY(0) - toSvgY(val),
      });
    }
    return { list, riemannSum };
  }, [nRects, upperB]);

  const exactIntegral = F(upperB) - F(a);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-cyan-200/80">Riman Yig‘indisi va Suv Ombori Hajmi</p>
          <p className="font-mono text-sm font-semibold text-white tabular-nums">
            V = ∫₀.₄^{upperB.toFixed(1)} Q(t) dt
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setNRects(12);
            setUpperB(4.0);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/20 transition-colors cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Tiklash
        </button>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full rounded-xl border border-white/15 bg-[#041526]/80"
        role="img"
        aria-label="Aniq integral va Riman to'rtburchaklari grafigi"
      >
        {[1, 2, 3, 4].map((gy) => (
          <line
            key={`iy-${gy}`}
            x1={40}
            y1={toSvgY(gy)}
            x2={W - 20}
            y2={toSvgY(gy)}
            stroke="rgba(255,255,255,0.08)"
          />
        ))}

        {/* Riemann Rectangles */}
        {rects.list.map((r, idx) => (
          <rect
            key={idx}
            x={r.x}
            y={r.y}
            width={r.w}
            height={Math.max(0, r.h)}
            fill="rgba(34, 211, 238, 0.28)"
            stroke="rgba(103, 232, 249, 0.7)"
            strokeWidth="1"
          />
        ))}

        <line x1={40} y1={toSvgY(0)} x2={W - 20} y2={toSvgY(0)} stroke="rgba(255,255,255,0.35)" strokeWidth="1.3" />
        <line x1={toSvgX(0)} y1={15} x2={toSvgX(0)} y2={H - 25} stroke="rgba(255,255,255,0.35)" strokeWidth="1.3" />

        <path d={curvePath} fill="none" stroke="#fbbf24" strokeWidth="2.8" />
      </svg>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 rounded-xl border border-white/10 bg-white/5 p-3">
          <div className="flex items-center justify-between text-xs text-slate-200">
            <span>Bo‘laklar soni (n)</span>
            <span className="font-mono font-semibold text-cyan-300 tabular-nums">{nRects} ta</span>
          </div>
          <input
            type="range"
            min="3"
            max="50"
            step="1"
            value={nRects}
            onChange={(e) => setNRects(parseInt(e.target.value, 10))}
            className="math-slider w-full"
          />
        </label>

        <label className="flex flex-col gap-1.5 rounded-xl border border-white/10 bg-white/5 p-3">
          <div className="flex items-center justify-between text-xs text-slate-200">
            <span>Yuqori chegara (b soat)</span>
            <span className="font-mono font-semibold text-amber-300 tabular-nums">{upperB.toFixed(1)} s</span>
          </div>
          <input
            type="range"
            min="1.4"
            max="4.8"
            step="0.2"
            value={upperB}
            onChange={(e) => setUpperB(parseFloat(e.target.value))}
            className="math-slider w-full"
          />
        </label>
      </div>

      <div className="grid grid-cols-3 gap-2 rounded-xl border border-white/10 bg-black/25 px-3 py-2.5 text-center font-mono text-xs tabular-nums">
        <div>
          <span className="block text-slate-400">Taqribiy yig‘indi</span>
          <span className="font-semibold text-cyan-300">{rects.riemannSum.toFixed(3)} ming m³</span>
        </div>
        <div>
          <span className="block text-slate-400">Aniq integral</span>
          <span className="font-semibold text-amber-300">{exactIntegral.toFixed(3)} ming m³</span>
        </div>
        <div>
          <span className="block text-slate-400">Xatolik Δ</span>
          <span className="font-semibold text-emerald-300">
            {Math.abs(exactIntegral - rects.riemannSum).toFixed(4)}
          </span>
        </div>
      </div>
    </div>
  );
};

// 4. Differential Equation Slope Field: dH/dt = -k * (H - Heq)
const DifferentialVisualizer: React.FC = () => {
  const [k, setK] = useState<number>(0.75);
  const [h0, setH0] = useState<number>(4.4);
  const hEq = 2.0;

  const xMin = 0;
  const xMax = 5;
  const yMin = 0;
  const yMax = 5;

  const toSvgX = (x: number) => ((x - xMin) / (xMax - xMin)) * (W - 60) + 40;
  const toSvgY = (y: number) => H - 30 - ((y - yMin) / (yMax - yMin)) * (H - 55);

  const arrows = useMemo(() => {
    const segs = [];
    for (let t = 0.25; t <= 4.75; t += 0.45) {
      for (let h = 0.4; h <= 4.6; h += 0.52) {
        const slope = -k * (h - hEq);
        const angle = Math.atan(slope * 0.7);
        const len = 10;
        const cx = toSvgX(t);
        const cy = toSvgY(h);
        const dx = Math.cos(angle) * len;
        const dy = -Math.sin(angle) * len;
        segs.push({ x1: cx - dx, y1: cy - dy, x2: cx + dx, y2: cy + dy });
      }
    }
    return segs;
  }, [k]);

  const solutionPath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 150; i++) {
      const t = (i / 150) * xMax;
      const h = hEq + (h0 - hEq) * Math.exp(-k * t);
      pts.push(`${i === 0 ? 'M' : 'L'} ${toSvgX(t).toFixed(1)} ${toSvgY(h).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [k, h0]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-lime-200/80">Yo‘nalishlar Maydoni va Yechim Egri Chizig‘i</p>
          <p className="font-mono text-sm font-semibold text-white tabular-nums">
            dH/dt = -{k.toFixed(2)}·(H - 2.0)
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setK(0.75);
            setH0(4.4);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/20 transition-colors cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Tiklash
        </button>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full rounded-xl border border-white/15 bg-[#09180f]/80"
        role="img"
        aria-label="Differensial tenglama yo'nalishlar maydoni"
      >
        {/* Equilibrium Line */}
        <line
          x1={40}
          y1={toSvgY(hEq)}
          x2={W - 20}
          y2={toSvgY(hEq)}
          stroke="#fbbf24"
          strokeDasharray="6 4"
          strokeWidth="1.5"
        />

        {/* Slope Field */}
        {arrows.map((s, idx) => (
          <line
            key={idx}
            x1={s.x1}
            y1={s.y1}
            x2={s.x2}
            y2={s.y2}
            stroke="rgba(163, 230, 53, 0.45)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        ))}

        <line x1={40} y1={toSvgY(0)} x2={W - 20} y2={toSvgY(0)} stroke="rgba(255,255,255,0.35)" strokeWidth="1.3" />
        <line x1={toSvgX(0)} y1={15} x2={toSvgX(0)} y2={H - 25} stroke="rgba(255,255,255,0.35)" strokeWidth="1.3" />

        {/* Solution Curve */}
        <path d={solutionPath} fill="none" stroke="#38bdf8" strokeWidth="3.2" />
        <circle cx={toSvgX(0)} cy={toSvgY(h0)} r="6" fill="#fbbf24" stroke="#09180f" strokeWidth="2" />

        <text x={W - 140} y={toSvgY(hEq) - 8} fill="#fbbf24" fontSize="11" fontFamily="JetBrains Mono">
          Muvozanat H = 2.0m
        </text>
      </svg>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 rounded-xl border border-white/10 bg-white/5 p-3">
          <div className="flex items-center justify-between text-xs text-slate-200">
            <span>So‘nish koeffitsiyenti (k)</span>
            <span className="font-mono font-semibold text-lime-300 tabular-nums">{k.toFixed(2)} s⁻¹</span>
          </div>
          <input
            type="range"
            min="0.2"
            max="1.8"
            step="0.05"
            value={k}
            onChange={(e) => setK(parseFloat(e.target.value))}
            className="math-slider w-full"
          />
        </label>

        <label className="flex flex-col gap-1.5 rounded-xl border border-white/10 bg-white/5 p-3">
          <div className="flex items-center justify-between text-xs text-slate-200">
            <span>Boshlang‘ich bosim (H₀)</span>
            <span className="font-mono font-semibold text-amber-300 tabular-nums">{h0.toFixed(1)} m</span>
          </div>
          <input
            type="range"
            min="0.4"
            max="4.8"
            step="0.1"
            value={h0}
            onChange={(e) => setH0(parseFloat(e.target.value))}
            className="math-slider w-full"
          />
        </label>
      </div>
    </div>
  );
};

// 5. Matrix 2x2 Linear Transformation Visualizer
const MatrixVisualizer: React.FC = () => {
  const [a, setA] = useState<number>(1.4);
  const [b, setB] = useState<number>(0.5);
  const [c, setC] = useState<number>(-0.3);
  const [d, setD] = useState<number>(1.2);

  const det = a * d - b * c;
  const cx = W / 2;
  const cy = H / 2;
  const scale = 55;

  const toPt = (x: number, y: number) => ({
    x: cx + x * scale,
    y: cy - y * scale,
  });

  const transform = (x: number, y: number) => ({
    x: a * x + b * y,
    y: c * x + d * y,
  });

  const p0 = toPt(0, 0);
  const pi = toPt(a, c);
  const pj = toPt(b, d);
  const pSum = toPt(a + b, c + d);

  const unitCorners = [
    toPt(0, 0),
    toPt(1, 0),
    toPt(1, 1),
    toPt(0, 1),
  ];

  const applyPreset = (na: number, nb: number, nc: number, nd: number) => {
    setA(na);
    setB(nb);
    setC(nc);
    setD(nd);
  };

  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-medium text-fuchsia-200/80">2×2 Matritsa Akslantirishi</p>
          <p className="font-mono text-sm font-semibold text-white tabular-nums">
            det(A) = {det.toFixed(2)} {Math.abs(det) < 0.05 ? '(Degenerat)' : ''}
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => applyPreset(1, 0, 0, 1)}
            className="rounded-lg border border-white/15 bg-white/10 px-2.5 py-1 text-xs font-medium text-white hover:bg-white/20 cursor-pointer"
          >
            Birlik
          </button>
          <button
            type="button"
            onClick={() => applyPreset(0.7, -0.7, 0.7, 0.7)}
            className="rounded-lg border border-white/15 bg-white/10 px-2.5 py-1 text-xs font-medium text-white hover:bg-white/20 cursor-pointer"
          >
            Burish 45°
          </button>
          <button
            type="button"
            onClick={() => applyPreset(1.4, 0.7, 0, 1.0)}
            className="rounded-lg border border-white/15 bg-white/10 px-2.5 py-1 text-xs font-medium text-white hover:bg-white/20 cursor-pointer"
          >
            Siljish
          </button>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full rounded-xl border border-white/15 bg-[#16071c]/80"
        role="img"
        aria-label="2x2 matritsa chiziqli akslantirish grafigi"
      >
        {[-3, -2, -1, 0, 1, 2, 3].map((g) => (
          <React.Fragment key={g}>
            <line
              x1={cx + g * scale}
              y1={15}
              x2={cx + g * scale}
              y2={H - 15}
              stroke="rgba(255,255,255,0.08)"
            />
            <line
              x1={25}
              y1={cy - g * scale}
              x2={W - 25}
              y2={cy - g * scale}
              stroke="rgba(255,255,255,0.08)"
            />
          </React.Fragment>
        ))}

        {/* Axes */}
        <line x1={25} y1={cy} x2={W - 25} y2={cy} stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" />
        <line x1={cx} y1={15} x2={cx} y2={H - 15} stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" />

        {/* Original Unit Square */}
        <polygon
          points={unitCorners.map((p) => `${p.x},${p.y}`).join(' ')}
          fill="rgba(255,255,255,0.06)"
          stroke="rgba(255,255,255,0.35)"
          strokeDasharray="4 3"
          strokeWidth="1.2"
        />

        {/* Transformed Parallelogram */}
        <polygon
          points={`${p0.x},${p0.y} ${pi.x},${pi.y} ${pSum.x},${pSum.y} ${pj.x},${pj.y}`}
          fill={det >= 0 ? 'rgba(232, 121, 249, 0.25)' : 'rgba(251, 113, 133, 0.28)'}
          stroke={det >= 0 ? '#e879f9' : '#fb7185'}
          strokeWidth="2"
        />

        {/* Basis vectors */}
        <line x1={p0.x} y1={p0.y} x2={pi.x} y2={pi.y} stroke="#fbbf24" strokeWidth="3" />
        <circle cx={pi.x} cy={pi.y} r="5" fill="#fbbf24" />
        <text x={pi.x + 8} y={pi.y} fill="#fbbf24" fontSize="12" fontFamily="JetBrains Mono">
          î′({a.toFixed(1)}, {c.toFixed(1)})
        </text>

        <line x1={p0.x} y1={p0.y} x2={pj.x} y2={pj.y} stroke="#38bdf8" strokeWidth="3" />
        <circle cx={pj.x} cy={pj.y} r="5" fill="#38bdf8" />
        <text x={pj.x + 8} y={pj.y} fill="#38bdf8" fontSize="12" fontFamily="JetBrains Mono">
          ĵ′({b.toFixed(1)}, {d.toFixed(1)})
        </text>

        {/* Transformed sample point (1,1) */}
        <circle
          cx={toPt(transform(1, 1).x, transform(1, 1).y).x}
          cy={toPt(transform(1, 1).x, transform(1, 1).y).y}
          r="4"
          fill="#f8fafc"
        />
      </svg>

      <div className="grid grid-cols-2 gap-2.5">
        {[
          { label: 'a (îₓ)', val: a, set: setA },
          { label: 'b (ĵₓ)', val: b, set: setB },
          { label: 'c (îᵧ)', val: c, set: setC },
          { label: 'd (ĵᵧ)', val: d, set: setD },
        ].map((item) => (
          <label
            key={item.label}
            className="flex flex-col gap-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2"
          >
            <div className="flex items-center justify-between text-xs text-slate-200">
              <span className="font-mono">{item.label}</span>
              <span className="font-mono font-semibold text-amber-300 tabular-nums">
                {item.val.toFixed(1)}
              </span>
            </div>
            <input
              type="range"
              min="-1.8"
              max="2.0"
              step="0.1"
              value={item.val}
              onChange={(e) => item.set(parseFloat(e.target.value))}
              className="math-slider w-full"
            />
          </label>
        ))}
      </div>
    </div>
  );
};

export const MathVisualizer: React.FC<MathVisualizerProps> = ({ kind }) => {
  switch (kind) {
    case 'limit':
      return <LimitVisualizer />;
    case 'derivative':
      return <DerivativeVisualizer />;
    case 'integral':
      return <IntegralVisualizer />;
    case 'differential':
      return <DifferentialVisualizer />;
    case 'matrix':
      return <MatrixVisualizer />;
    default:
      return null;
  }
};
