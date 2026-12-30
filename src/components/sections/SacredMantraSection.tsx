import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX, RotateCw } from 'lucide-react';
import { SACRED_MANTRAS } from '../../data/mantras';
import { DharmaWheel } from '../ui/DharmaWheel';
import { MalaCounter } from '../ui/MalaCounter';
import {
  BhikkhuMeditatingIcon,
  SingingBowlIcon,
} from '../ui/BuddhistIcons';

/**
 * Synthesizes a soft Tibetan brass singing-bowl harmonic chime via Web Audio API.
 */
function playSingingBowlChime(baseFreq = 256, duration = 2.8) {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const harmonics = [
      { mult: 1.0, gain: 0.14, decay: duration },
      { mult: 2.71, gain: 0.055, decay: duration * 0.72 },
      { mult: 5.04, gain: 0.022, decay: duration * 0.5 },
    ];

    harmonics.forEach(({ mult, gain, decay }) => {
      const osc = ctx.createOscillator();
      const amp = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq * mult, now);

      amp.gain.setValueAtTime(0.0001, now);
      amp.gain.linearRampToValueAtTime(gain, now + 0.03);
      amp.gain.exponentialRampToValueAtTime(0.0001, now + decay);

      osc.connect(amp);
      amp.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + decay + 0.05);
    });

    window.setTimeout(() => {
      ctx.close().catch(() => {});
    }, (duration + 0.3) * 1000);
  } catch {
    // Gracefully ignore audio errors on restricted devices
  }
}

/**
 * Subtle warm wooden mala-bead click tone.
 */
function playMalaBeadTone() {
  playSingingBowlChime(432, 0.45);
}

/**
 * Full-width Deep Sacred Teal sanctuary band combining the spinning golden
 * Dharma Wheel, Tibetan/Pali chanting scripts, singing-bowl chime, meditating
 * Bhikkhu motif, and interactive 108-bead chanting mala counter.
 */
export const SacredMantraSection: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [soundOn, setSoundOn] = useState(true);
  const [spinCount, setSpinCount] = useState(0);

  const mantra = SACRED_MANTRAS[index];

  const handleSpin = (nextIndex?: number) => {
    setRotation((r) => r + 360);
    setSpinCount((c) => c + 1);
    setIndex((prev) =>
      typeof nextIndex === 'number' ? nextIndex : (prev + 1) % SACRED_MANTRAS.length,
    );
    if (soundOn) {
      playSingingBowlChime();
    }
  };

  return (
    <section
      id="mantras"
      aria-label="Interactive Dharma Wheel, Singing Bowl, and 108-Bead Chanting Mala"
      className="relative overflow-hidden bg-gradient-to-br from-primary-deep via-primary-dark to-primary text-ivory py-12 sm:py-20"
    >
      {/* Single softly faded transparent lotus background illustration */}
      <img
        src="/assets/illus-lotus-gold.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none select-none absolute left-1/2 -translate-x-1/2 bottom-0 w-[560px] max-w-[96vw] h-auto opacity-[0.13] illus-fade-wide"
      />

      {/* Fine top and bottom gold hairline rules */}
      <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-gold/70 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-gold/70 to-transparent" />

      <div className="site-container relative z-10 flex flex-col lg:flex-row items-center justify-between gap-9 xl:gap-12">
        {/* Left: Interactive Golden Dharma Wheel + Singing Bowl */}
        <div className="flex flex-col items-center shrink-0">
          <button
            type="button"
            onClick={() => handleSpin()}
            aria-label="Spin the Dharma Wheel to reveal the next sacred chant"
            className="group relative rounded-full p-2 focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-primary-dark transition-transform active:scale-95 cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="absolute inset-4 rounded-full bg-gold/10 blur-2xl group-hover:bg-gold/20 transition-colors"
            />
            <motion.div
              animate={{ rotate: rotation }}
              transition={{ duration: 1.65, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <DharmaWheel
                className="w-[152px] h-[152px] sm:w-[215px] sm:h-[215px]"
                color="#EBC34B"
                strokeWidth={2.7}
              />
            </motion.div>
          </button>

          <div className="mt-4 flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleSpin()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/15 border border-gold/55 text-gold-light hover:bg-gold hover:text-primary-deep font-heading text-[11px] font-bold uppercase tracking-[0.06em] transition-colors cursor-pointer"
            >
              <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Spin Wheel{spinCount > 0 ? ` (${spinCount})` : ''}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (soundOn) {
                  playSingingBowlChime();
                } else {
                  setSoundOn(true);
                  playSingingBowlChime();
                }
              }}
              aria-label="Ring singing bowl chime"
              title="Ring Singing Bowl"
              className="w-9 h-9 rounded-full border border-gold/45 text-gold hover:bg-gold hover:text-primary-deep inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <SingingBowlIcon className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => setSoundOn((s) => !s)}
              aria-label={soundOn ? 'Mute singing bowl chime' : 'Enable singing bowl chime'}
              className="w-9 h-9 rounded-full border border-gold/40 text-gold-light hover:bg-gold/20 inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              {soundOn ? (
                <Volume2 className="w-4 h-4" aria-hidden="true" />
              ) : (
                <VolumeX className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Center: Sacred Tibetan / Pali Script & Reflection */}
        <div className="flex-1 text-center lg:text-left max-w-[540px]">
          <div className="inline-flex items-center gap-2 mb-3">
            <BhikkhuMeditatingIcon className="w-6 h-6 text-gold shrink-0" />
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-gold-light/90">
              {mantra.origin}
            </p>
          </div>

          <motion.div
            key={mantra.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <p
              className={`text-[28px] sm:text-[44px] text-gold leading-[1.3] mb-2 break-words ${
                mantra.scriptFont === 'tibetan' ? 'font-tibetan' : 'font-devanagari'
              }`}
            >
              {mantra.script}
            </p>

            <p className="font-script italic text-[22px] sm:text-[32px] text-ivory leading-tight mb-2">
              {mantra.transliteration}
            </p>

            <p className="font-heading text-[12.5px] font-bold uppercase tracking-[0.08em] text-gold-light mb-3">
              &ldquo;{mantra.translation}&rdquo;
            </p>

            <p className="text-[14px] leading-[1.7] text-ivory/85 max-w-[54ch] mx-auto lg:mx-0">
              {mantra.reflection}
            </p>
          </motion.div>

          {/* Chant Selector Tabs */}
          <div
            className="mt-6 flex flex-wrap justify-center lg:justify-start gap-2"
            role="tablist"
            aria-label="Choose a Buddhist chant"
          >
            {SACRED_MANTRAS.map((item, i) => (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={i === index}
                onClick={() => handleSpin(i)}
                className={`px-3.5 py-2 rounded-full font-heading text-[11px] font-bold uppercase tracking-[0.04em] transition-colors cursor-pointer ${
                  i === index
                    ? 'bg-gold text-primary-deep shadow-md'
                    : 'bg-white/10 text-ivory/85 border border-gold/25 hover:border-gold/70 hover:text-gold-light'
                }`}
              >
                {item.transliteration.split(' ').slice(0, 2).join(' ')}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Interactive 108-Bead Chanting Mala Counter */}
        <MalaCounter
          mantraLabel={mantra.transliteration}
          onBeadClick={() => {
            if (soundOn) playMalaBeadTone();
          }}
        />
      </div>
    </section>
  );
};
