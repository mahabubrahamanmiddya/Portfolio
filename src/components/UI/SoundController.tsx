"use client";

import { useEffect, useRef } from "react";

// Unique slash/metallic click synthesizer helper
const playUniqueClickSound = (ctx: AudioContext) => {
  const now = ctx.currentTime;

  // 1. High-frequency sharp slash transient (White Noise)
  const bufferSize = 0.12 * ctx.sampleRate; // Very short burst
  const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const output = noiseBuffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    output[i] = Math.random() * 2 - 1;
  }
  const noiseNode = ctx.createBufferSource();
  noiseNode.buffer = noiseBuffer;

  const noiseFilter = ctx.createBiquadFilter();
  noiseFilter.type = "highpass";
  noiseFilter.frequency.setValueAtTime(1500, now);
  noiseFilter.frequency.exponentialRampToValueAtTime(600, now + 0.1);

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.18, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

  noiseNode.connect(noiseFilter);
  noiseFilter.connect(noiseGain);
  noiseGain.connect(ctx.destination);
  noiseNode.start(now);

  // 2. Metallic Sword Ring 1 (Sine wave at 1800Hz)
  const osc1 = ctx.createOscillator();
  osc1.type = "sine";
  osc1.frequency.setValueAtTime(1800, now);
  osc1.frequency.exponentialRampToValueAtTime(400, now + 0.12);

  const gain1 = ctx.createGain();
  gain1.gain.setValueAtTime(0.08, now);
  gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

  osc1.connect(gain1);
  gain1.connect(ctx.destination);
  osc1.start(now);
  osc1.stop(now + 0.15);

  // 3. Metallic Sword Ring 2 (Detuned higher sine wave at 2500Hz for sharp clash)
  const osc2 = ctx.createOscillator();
  osc2.type = "sine";
  osc2.frequency.setValueAtTime(2500, now);
  osc2.frequency.exponentialRampToValueAtTime(800, now + 0.06);

  const gain2 = ctx.createGain();
  gain2.gain.setValueAtTime(0.04, now);
  gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

  osc2.connect(gain2);
  gain2.connect(ctx.destination);
  osc2.start(now);
  osc2.stop(now + 0.08);
};

export function SoundController() {
  const audioCtxRef = useRef<AudioContext | null>(null);

  const triggerSound = async () => {
    // 1. Initialize Audio Context on first click (gesture bypass)
    if (!audioCtxRef.current) {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      audioCtxRef.current = new AudioContextClass();
    }

    const ctx = audioCtxRef.current;

    // 2. Resume if suspended
    if (ctx.state === "suspended") {
      await ctx.resume();
    }

    // 3. Play the synth slash sound
    playUniqueClickSound(ctx);
  };

  useEffect(() => {
    const handleGlobalClick = () => {
      triggerSound().catch((err) => {
        console.warn("AudioContext failed to trigger:", err);
      });
    };

    const handleIntroComplete = () => {
      triggerSound().catch((err) => {
        console.warn("IntroComplete audio failed to trigger:", err);
      });
    };

    window.addEventListener("click", handleGlobalClick);
    window.addEventListener("introComplete", handleIntroComplete);

    return () => {
      window.removeEventListener("click", handleGlobalClick);
      window.removeEventListener("introComplete", handleIntroComplete);
    };
  }, []);

  return null; // Return null to completely hide the UI Sound toggle widget
}

export default SoundController;
