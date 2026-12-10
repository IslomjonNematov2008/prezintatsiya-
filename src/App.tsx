import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Palette,
  X,
} from 'lucide-react';
import { OrnamentalBackdrop } from './components/OrnamentalBackdrop';
import { SlideRenderer } from './components/SlideRenderer';
import { PatternKind, SLIDES } from './data/presentationData';

const PATTERN_OPTIONS: { id: PatternKind | 'auto'; label: string }[] = [
  { id: 'auto', label: 'Avto (Har slaydda har xil)' },
  { id: 'girih', label: 'O‘zbek Girih' },
  { id: 'hydro-wave', label: 'Gidro-To‘lqin' },
  { id: 'hex-lattice', label: 'Oltiburchak To‘r' },
  { id: 'compass-tangent', label: 'Kompas Chiziqlari' },
  { id: 'isometric-diamond', label: 'Izometrik Romb' },
  { id: 'rosette', label: 'Rozetka Naqsh' },
];

export default function App() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [patternOverride, setPatternOverride] = useState<PatternKind | 'auto'>('auto');
  const [themeOverrideIdx, setThemeOverrideIdx] = useState<number | null>(null);
  const [overviewOpen, setOverviewOpen] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const slide = SLIDES[currentIndex];
  const activePattern: PatternKind =
    patternOverride === 'auto' ? slide.pattern : patternOverride;
  const activeTheme =
    themeOverrideIdx !== null ? SLIDES[themeOverrideIdx].theme : slide.theme;

  const goTo = useCallback((idx: number) => {
    const clamped = Math.max(0, Math.min(SLIDES.length - 1, idx));
    setCurrentIndex(clamped);
    setOverviewOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev < SLIDES.length - 1 ? prev + 1 : 0));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : SLIDES.length - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'SELECT')) {
        return;
      }
      if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'Escape' && overviewOpen) {
        setOverviewOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev, overviewOpen]);

  // Fullscreen sync
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && rootRef.current) {
        await rootRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Fallback safely if iframe blocks fullscreen
      setIsFullscreen((prev) => !prev);
    }
  };

  const cyclePalette = () => {
    setThemeOverrideIdx((prev) => {
      if (prev === null) return (currentIndex + 1) % SLIDES.length;
      const next = (prev + 1) % SLIDES.length;
      return next === currentIndex ? null : next;
    });
  };

  return (
    <div
      ref={rootRef}
      className="relative flex min-h-screen flex-col overflow-x-hidden text-slate-100"
    >
      {/* Dynamic Colorful & Patterned Non-White Background */}
      <OrnamentalBackdrop pattern={activePattern} theme={activeTheme} />

      {/* Top Bar: Strictly 3 Zones */}
      <header className="relative z-20 flex items-center justify-between gap-8 border-b border-white/15 bg-black/30 px-6 py-3.5 backdrop-blur-md">
        <a
          href="#kirish-qismi"
          onClick={(e) => {
            e.preventDefault();
            goTo(0);
          }}
          className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
        >
          Oliy Matematika
        </a>

        <nav
          aria-label="Asosiy bo‘limlar"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-200"
        >
          <a
            href="#kirish-qismi"
            onClick={(e) => {
              e.preventDefault();
              goTo(0);
            }}
            className={`transition-colors whitespace-nowrap shrink-0 hover:text-white hover:underline underline-offset-4 ${
              currentIndex === 0 ? 'text-amber-300 underline' : ''
            }`}
          >
            Kirish
          </a>
          <a
            href="#fan-ahamiyati"
            onClick={(e) => {
              e.preventDefault();
              goTo(1);
            }}
            className={`transition-colors whitespace-nowrap shrink-0 hover:text-white hover:underline underline-offset-4 ${
              currentIndex === 1 ? 'text-amber-300 underline' : ''
            }`}
          >
            Mavzular
          </a>
          <a
            href="#limitlar"
            onClick={(e) => {
              e.preventDefault();
              goTo(2);
            }}
            className={`transition-colors whitespace-nowrap shrink-0 hover:text-white hover:underline underline-offset-4 ${
              currentIndex >= 2 && currentIndex <= 5 ? 'text-amber-300 underline' : ''
            }`}
          >
            Simulyator
          </a>
          <a
            href="#chiziqli-algebra"
            onClick={(e) => {
              e.preventDefault();
              goTo(6);
            }}
            className={`transition-colors whitespace-nowrap shrink-0 hover:text-white hover:underline underline-offset-4 ${
              currentIndex === 6 ? 'text-amber-300 underline' : ''
            }`}
          >
            Matritsalar
          </a>
          <a
            href="#xulosa-test"
            onClick={(e) => {
              e.preventDefault();
              goTo(7);
            }}
            className={`transition-colors whitespace-nowrap shrink-0 hover:text-white hover:underline underline-offset-4 ${
              currentIndex === 7 ? 'text-amber-300 underline' : ''
            }`}
          >
            Xulosa
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={toggleFullscreen}
            className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-300 cursor-pointer whitespace-nowrap shrink-0"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="h-3.5 w-3.5" />
                Oddiy ko‘rinish
              </>
            ) : (
              <>
                <Maximize2 className="h-3.5 w-3.5" />
                Taqdimot rejimi
              </>
            )}
          </button>
        </div>
      </header>

      {/* Workspace Utility Strip (Pattern & Color Controls) */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 pt-5 sm:px-6">
        <div className="flex items-center gap-2 text-xs text-slate-200/90 tabular-nums">
          <span className="font-mono font-semibold text-amber-300">
            {String(currentIndex + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
          </span>
          <span aria-hidden="true">·</span>
          <span>{activeTheme.name}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="flex items-center gap-2 rounded-lg border border-white/15 bg-black/30 px-3 py-1.5 text-xs text-slate-200 backdrop-blur-sm">
            <span>Naqsh:</span>
            <select
              value={patternOverride}
              onChange={(e) => setPatternOverride(e.target.value as PatternKind | 'auto')}
              className="bg-transparent font-medium text-amber-300 outline-none cursor-pointer"
            >
              {PATTERN_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id} className="bg-slate-900 text-slate-100">
                  {opt.label}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            onClick={cyclePalette}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-black/30 px-3 py-1.5 text-xs font-medium text-slate-100 backdrop-blur-sm transition-colors hover:bg-white/15 cursor-pointer whitespace-nowrap"
          >
            <Palette className="h-3.5 w-3.5 text-amber-300" />
            Rangni almashtirish
          </button>

          <button
            type="button"
            onClick={() => setOverviewOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-black/30 px-3 py-1.5 text-xs font-medium text-slate-100 backdrop-blur-sm transition-colors hover:bg-white/15 cursor-pointer whitespace-nowrap"
          >
            <LayoutGrid className="h-3.5 w-3.5 text-cyan-300" />
            Slaydlar
          </button>
        </div>
      </div>

      {/* Main Slide Stage */}
      <main className="relative z-10 flex flex-1 items-center px-4 py-4 sm:px-6">
        <SlideRenderer
          slide={slide}
          onNext={handleNext}
          onOpenOverview={() => setOverviewOpen(true)}
        />
      </main>

      {/* Slide Navigation Dock */}
      <section
        aria-label="Slaydlar navigatsiyasi"
        className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-5 sm:px-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/15 bg-black/35 px-4 py-3 backdrop-blur-md">
          <button
            type="button"
            onClick={handlePrev}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20 cursor-pointer whitespace-nowrap"
          >
            <ChevronLeft className="h-4 w-4" />
            Oldingi
          </button>

          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {SLIDES.map((s, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => goTo(idx)}
                  aria-label={`${idx + 1}-slayd: ${s.title}`}
                  className={`h-9 min-w-[36px] rounded-lg px-2.5 font-mono text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-amber-400 text-slate-950'
                      : 'border border-white/15 bg-white/5 text-slate-200 hover:bg-white/15'
                  }`}
                >
                  {String(idx + 1).padStart(2, '0')}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-300 cursor-pointer whitespace-nowrap"
          >
            Keyingi
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* Quiet Academic Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-black/30 px-6 py-4 text-center text-xs text-slate-300 backdrop-blur-sm">
        <p>
          Gidroenergetika yo‘nalishi, 38-26 guruh talabasi Ne’matov Islomjon tomonidan Oliy matematika fanidan yaratilgan · Qabul qildi: Usmonova Nodiraxon
        </p>
      </footer>

      {/* Slide Overview Modal */}
      {overviewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Barcha slaydlar ro‘yxati"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
        >
          <div className="max-h-[88vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-white/20 bg-[#081329] p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h2 className="font-display text-xl font-bold text-white">
                  Taqdimot Slaydlari Xaritasi
                </h2>
                <p className="text-xs text-slate-300">
                  Istalgan slaydga o‘tish uchun ustiga bosing
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOverviewOpen(false)}
                aria-label="Yopish"
                className="rounded-lg border border-white/15 bg-white/10 p-2 text-slate-200 hover:bg-white/20 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => goTo(idx)}
                  className={`group flex flex-col justify-between gap-3 rounded-xl border p-4 text-left transition-transform hover:-translate-y-0.5 cursor-pointer ${
                    idx === currentIndex
                      ? 'border-amber-400 ring-1 ring-amber-400/50'
                      : 'border-white/15 hover:border-white/35'
                  }`}
                  style={{
                    background: `linear-gradient(135deg, ${s.theme.bgFrom}, ${s.theme.bgVia})`,
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono text-amber-300 tabular-nums">
                      <span>Slayd {String(idx + 1).padStart(2, '0')}</span>
                      <span>{s.pattern}</span>
                    </div>
                    <h3 className="mt-2 font-display text-sm font-semibold text-white">
                      {s.title}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-300 line-clamp-2">{s.subtitle}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
