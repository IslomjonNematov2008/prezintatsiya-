import React from 'react';
import { ArrowRight, BookOpen, Compass, Droplets, Sigma } from 'lucide-react';
import { SlideData } from '../data/presentationData';
import { MathVisualizer } from './MathVisualizers';
import { QuizPanel } from './QuizPanel';

interface SlideRendererProps {
  slide: SlideData;
  onNext: () => void;
  onOpenOverview: () => void;
}

const GirihEmblem: React.FC = () => (
  <svg
    viewBox="0 0 260 260"
    className="h-48 w-48 sm:h-60 sm:w-60 text-amber-300/85 drop-shadow-[0_0_24px_rgba(251,191,36,0.22)]"
    aria-hidden="true"
  >
    <circle cx="130" cy="130" r="118" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="6 4" />
    <circle cx="130" cy="130" r="96" fill="none" stroke="rgba(56,189,248,0.65)" strokeWidth="1.4" />
    <polygon
      points="130,18 160,84 230,74 176,126 226,186 156,174 130,242 104,174 34,186 84,126 30,74 100,84"
      fill="rgba(251, 191, 36, 0.08)"
      stroke="currentColor"
      strokeWidth="1.6"
    />
    <rect
      x="68"
      y="68"
      width="124"
      height="124"
      fill="none"
      stroke="rgba(110, 231, 183, 0.55)"
      strokeWidth="1.2"
    />
    <rect
      x="68"
      y="68"
      width="124"
      height="124"
      transform="rotate(45 130 130)"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    />
    <circle cx="130" cy="130" r="34" fill="rgba(8, 21, 51, 0.85)" stroke="currentColor" strokeWidth="1.6" />
    <text
      x="130"
      y="141"
      textAnchor="middle"
      fill="#fde68a"
      fontSize="36"
      fontFamily="Outfit, sans-serif"
      fontWeight="700"
    >
      ∫∑
    </text>
  </svg>
);

export const SlideRenderer: React.FC<SlideRendererProps> = ({
  slide,
  onNext,
  onOpenOverview,
}) => {
  // SLIDE 1: Dedicated Kirish Qismi (Title & Dedication Slide)
  if (slide.index === 0) {
    return (
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 py-4 lg:py-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left Hero Column */}
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-amber-300/25 bg-[#061128]/78 p-7 backdrop-blur-md sm:p-10 lg:col-span-8">
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-amber-300">
                <span>01</span>
                <span aria-hidden="true">·</span>
                <span>Alohida kirish qismi</span>
                <span aria-hidden="true">·</span>
                <span>Gidroenergetika yo‘nalishi</span>
              </div>

              <p className="font-display text-lg font-semibold text-cyan-300 sm:text-xl">
                Oliy matematika fanidan yaratgan prezintatsiyasi
              </p>

              <h1 className="font-display text-3xl font-bold leading-tight text-white sm:text-5xl">
                {slide.title}
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-slate-200/90">
                {slide.leadText}
              </p>
            </div>

            {/* Formal Attribution Grid (Clean, Dignified, No Pill Clutter) */}
            <div className="grid grid-cols-1 gap-4 border-t border-white/15 pt-6 sm:grid-cols-2">
              <div className="rounded-xl border border-amber-300/25 bg-amber-400/[0.07] p-4">
                <p className="text-xs font-medium text-amber-200/80">
                  Bu prezintatsiyani yaratdi
                </p>
                <p className="mt-1 font-display text-xl font-bold text-white">
                  Ne’matov Islomjon
                </p>
                <p className="mt-1 text-sm text-slate-300">
                  Gidroenergetika yo‘nalishi · 38-26 guruh talabasi
                </p>
              </div>

              <div className="rounded-xl border border-cyan-300/25 bg-cyan-400/[0.07] p-4">
                <p className="text-xs font-medium text-cyan-200/80">
                  Qabul qildi
                </p>
                <p className="mt-1 font-display text-xl font-bold text-white">
                  Usmonova Nodiraxon
                </p>
                <p className="mt-1 text-sm text-slate-300">
                  Oliy matematika fani o‘qituvchisi
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={onNext}
                className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-300 cursor-pointer whitespace-nowrap"
              >
                Taqdimotni boshlash
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onOpenOverview}
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white/20 cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="h-4 w-4" />
                Barcha slaydlar (8)
              </button>
            </div>
          </div>

          {/* Right Ornamental Emblem & Hydro Formula Column */}
          <div className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-white/15 bg-[#061128]/72 p-7 text-center backdrop-blur-md lg:col-span-4">
            <div className="w-full text-left">
              <p className="text-xs font-medium text-slate-300">
                Gidroenergetika · Matematik Sintez
              </p>
              <p className="mt-0.5 font-mono text-xs text-amber-300">
                P = η · ρ · g · Q · H
              </p>
            </div>

            <GirihEmblem />

            <div className="w-full space-y-2 border-t border-white/15 pt-4 text-left">
              <p className="text-xs font-medium text-cyan-300">Taqdimot tarkibi</p>
              <p className="text-sm leading-relaxed text-slate-200">
                8 ta rang-barang naqshli slayd · 5 ta jonli matematik simulyator · Nazorat testi
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // SLIDE 2: Overview of Higher Mathematics in Hydroenergetics
  if (slide.index === 1) {
    return (
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 py-2">
        <div className="rounded-2xl border border-white/15 bg-[#04201c]/78 p-6 backdrop-blur-md sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-emerald-300">
            <span>{slide.chapter}</span>
            <span aria-hidden="true">·</span>
            <span>{slide.theme.name}</span>
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            {slide.title}
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-200">
            {slide.leadText}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {slide.points.map((pt) => (
            <div
              key={pt.code}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-emerald-300/20 bg-[#04201c]/78 p-6 backdrop-blur-md"
            >
              <div>
                <span className="font-mono text-sm font-semibold text-emerald-300 tabular-nums">
                  {pt.code}
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold text-white">
                  {pt.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-200/90">
                  {pt.detail}
                </p>
              </div>
              <div className="border-t border-white/10 pt-3 text-xs text-emerald-200/80">
                Gidrotexnik hisoblash moduli
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="flex flex-col justify-center gap-3 rounded-2xl border border-white/15 bg-[#04201c]/78 p-6 backdrop-blur-md lg:col-span-7">
            <div className="flex items-center gap-2 text-sm font-semibold text-amber-300">
              <Droplets className="h-4 w-4" />
              <span>Gidroenergetika bilan bog‘liqligi</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-200">
              {slide.hydroConnection}
            </p>
          </div>

          <div className="flex flex-col gap-3 rounded-2xl border border-white/15 bg-[#04201c]/78 p-6 backdrop-blur-md lg:col-span-5">
            {slide.formulas.map((f) => (
              <div key={f.label} className="border-b border-white/10 pb-2.5 last:border-b-0 last:pb-0">
                <p className="text-xs text-emerald-200/80">{f.label}</p>
                <p className="mt-0.5 font-mono text-sm font-semibold text-white">{f.expression}</p>
                <p className="text-xs text-slate-300">{f.meaning}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // SLIDE 8: Summary Formulas, Quiz, and Final Tribute
  if (slide.index === 7) {
    return (
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 py-2">
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-amber-300/25 bg-[#081021]/80 p-6 backdrop-blur-md md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium text-amber-300">
              {slide.chapter} · {slide.theme.name}
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
              {slide.title}
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-200">{slide.leadText}</p>
          </div>
          <div className="shrink-0 rounded-xl border border-amber-300/25 bg-amber-400/10 px-4 py-3 text-xs">
            <p className="text-amber-200">
              Yaratdi: <strong className="text-white">Ne’matov Islomjon</strong> (38-26 guruh)
            </p>
            <p className="mt-0.5 text-cyan-200">
              Qabul qildi: <strong className="text-white">Usmonova Nodiraxon</strong>
            </p>
          </div>
        </div>

        {/* Formula Summary Table */}
        <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#081021]/80 backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
            <h3 className="font-display text-base font-semibold text-white">
              Asosiy Formulalar Jamlanmasi
            </h3>
            <Sigma className="h-4 w-4 text-amber-300" />
          </div>
          <div className="grid grid-cols-1 divide-y divide-white/10 md:grid-cols-5 md:divide-x md:divide-y-0">
            {slide.formulas.map((f) => (
              <div key={f.label} className="p-4">
                <p className="text-xs font-medium text-amber-300">{f.label}</p>
                <p className="mt-1.5 font-mono text-sm font-semibold text-white tabular-nums">
                  {f.expression}
                </p>
                <p className="mt-1 text-xs text-slate-300">{f.meaning}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Quiz */}
        <QuizPanel />
      </div>
    );
  }

  // SLIDES 3–7: Two-Zone Interactive Education Layout (60% Interactive Stage + 40% Concept & Formula Deck)
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 py-2">
      <div className="flex flex-wrap items-end justify-between gap-4 rounded-2xl border border-white/15 px-6 py-5 backdrop-blur-md bg-black/30">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
            <span className={slide.theme.accentText}>{slide.chapter}</span>
            <span aria-hidden="true" className="text-slate-400">·</span>
            <span className="text-slate-300">{slide.theme.name}</span>
          </div>
          <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
            {slide.title}
          </h2>
        </div>
        <p className="max-w-md text-xs leading-relaxed text-slate-200 sm:text-sm">
          {slide.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
        {/* Left Zone: Interactive Simulation Stage (7 cols) */}
        <div
          className={`flex flex-col justify-between rounded-2xl border border-white/15 p-5 backdrop-blur-md lg:col-span-7 ${slide.theme.surfaceBg}`}
        >
          <MathVisualizer kind={slide.visualizer} />
        </div>

        {/* Right Zone: Concept & Formula Deck (5 cols) */}
        <div
          className={`flex flex-col justify-between gap-5 rounded-2xl border border-white/15 p-5 backdrop-blur-md lg:col-span-5 ${slide.theme.surfaceBg}`}
        >
          <div className="space-y-4">
            <div>
              <div className={`flex items-center gap-2 text-xs font-semibold ${slide.theme.accentText}`}>
                <Compass className="h-4 w-4" />
                <span>Nazariy tushuncha</span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                {slide.leadText}
              </p>
            </div>

            <div className="space-y-3 border-t border-white/10 pt-4">
              {slide.points.map((pt) => (
                <div key={pt.code} className="flex gap-3">
                  <span className={`font-mono text-xs font-semibold tabular-nums ${slide.theme.accentText}`}>
                    {pt.code}.
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-white">{pt.title}</h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-300">
                      {pt.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2.5 border-t border-white/10 pt-4">
              {slide.formulas.map((f) => (
                <div
                  key={f.label}
                  className="rounded-xl border border-white/10 bg-black/25 px-3.5 py-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-slate-300">{f.label}</span>
                    <span className="text-[11px] text-slate-400">{f.meaning}</span>
                  </div>
                  <p className="mt-1 font-mono text-sm font-semibold text-amber-300 tabular-nums">
                    {f.expression}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-cyan-300">
              <Droplets className="h-3.5 w-3.5" />
              <span>Gidroenergetika tatbiqi</span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-200">
              {slide.hydroConnection}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
