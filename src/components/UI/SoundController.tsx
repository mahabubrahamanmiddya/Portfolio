"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { Volume2, VolumeX } from "lucide-react";

export function SoundController() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const droneOsc1 = useRef<OscillatorNode | null>(null);
  const droneOsc2 = useRef<OscillatorNode | null>(null);
  const mainGain = useRef<GainNode | null>(null);

  // Initialize Audio Context and Synthesizer Nodes
  const initSynth = () => {
    if (audioCtxRef.current) return;

    const AudioContextClass = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioContextClass();
    audioCtxRef.current = ctx;

    // Main gain node for volume control
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.connect(ctx.destination);
    mainGain.current = gain;

    // 1. Low Drone Oscillator 1 (Deep base bass - 55Hz A1)
    const osc1 = ctx.createOscillator();
    osc1.type = "sawtooth";
    osc1.frequency.setValueAtTime(55, ctx.currentTime);

    // Low pass filter to make the saw wave dark and warm
    const filter1 = ctx.createBiquadFilter();
    filter1.type = "lowpass";
    filter1.frequency.setValueAtTime(120, ctx.currentTime);
    filter1.Q.setValueAtTime(1, ctx.currentTime);

    // Gain node for Osc 1
    const osc1Gain = ctx.createGain();
    osc1Gain.gain.setValueAtTime(0.35, ctx.currentTime);

    osc1.connect(filter1);
    filter1.connect(osc1Gain);
    osc1Gain.connect(gain);
    droneOsc1.current = osc1;

    // 2. Low Drone Oscillator 2 (Minor fifth - 82.4Hz E2)
    const osc2 = ctx.createOscillator();
    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(82.4, ctx.currentTime);

    const osc2Gain = ctx.createGain();
    osc2Gain.gain.setValueAtTime(0.45, ctx.currentTime);

    osc2.connect(osc2Gain);
    osc2Gain.connect(gain);
    droneOsc2.current = osc2;

    // LFO to modulate volume of oscillators for a breathing effect
    const lfo = ctx.createOscillator();
    lfo.frequency.setValueAtTime(0.15, ctx.currentTime); // very slow modulation (6-7 seconds)
    const lfoGain = ctx.createGain();
    lfoGain.gain.setValueAtTime(0.15, ctx.currentTime);
    lfo.connect(lfoGain);
    lfoGain.connect(osc1Gain.gain);
    lfo.start();

    // 3. White Noise Generator for Wind/Fog Atmosphere
    const bufferSize = 2 * ctx.sampleRate;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    const whiteNoise = ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    // Filter to turn white noise into a soft wind rumble
    const windFilter = ctx.createBiquadFilter();
    windFilter.type = "bandpass";
    windFilter.frequency.setValueAtTime(180, ctx.currentTime);
    windFilter.Q.setValueAtTime(0.7, ctx.currentTime);

    // Dynamic wind modulation LFO
    const windLFO = ctx.createOscillator();
    windLFO.frequency.setValueAtTime(0.08, ctx.currentTime);
    const windLFOGain = ctx.createGain();
    windLFOGain.gain.setValueAtTime(50, ctx.currentTime);
    windLFO.connect(windLFOGain);
    windLFOGain.connect(windFilter.frequency);
    windLFO.start();

    const windGain = ctx.createGain();
    windGain.gain.setValueAtTime(0.08, ctx.currentTime);

    whiteNoise.connect(windFilter);
    windFilter.connect(windGain);
    windGain.connect(gain);
    whiteNoise.start();

    // Start oscillators
    osc1.start();
    osc2.start();
  };

  // Sound Slash "Whoosh" Synth Effect
  const playSlashSound = useCallback(() => {
    if (!audioCtxRef.current || !isPlaying) return;
    const ctx = audioCtxRef.current;
    
    // Resume context if suspended (browser security)
    if (ctx.state === "suspended") {
      ctx.resume();
    }

    synthesizeSlash(ctx);
  }, [isPlaying]);

  // Standalone slash synthesizer helper
  const synthesizeSlash = (ctx: AudioContext) => {
    // 1. Noise Generator for Slash friction
    const bufferSize = 0.5 * ctx.sampleRate;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }
    const noiseNode = ctx.createBufferSource();
    noiseNode.buffer = noiseBuffer;

    const slashFilter = ctx.createBiquadFilter();
    slashFilter.type = "bandpass";
    
    // Frequency sweeps down rapidly like a slash sword slice
    slashFilter.frequency.setValueAtTime(800, ctx.currentTime);
    slashFilter.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.3);
    slashFilter.Q.setValueAtTime(4, ctx.currentTime);

    const slashGain = ctx.createGain();
    slashGain.gain.setValueAtTime(0.3, ctx.currentTime);
    slashGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);

    noiseNode.connect(slashFilter);
    slashFilter.connect(slashGain);
    slashGain.connect(ctx.destination);
    noiseNode.start();

    // 2. High Frequency Metallic Ping
    const ping = ctx.createOscillator();
    ping.type = "sine";
    ping.frequency.setValueAtTime(2200, ctx.currentTime);
    ping.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.15);

    const pingGain = ctx.createGain();
    pingGain.gain.setValueAtTime(0.05, ctx.currentTime);
    pingGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);

    ping.connect(pingGain);
    pingGain.connect(ctx.destination);
    ping.start();
    ping.stop(ctx.currentTime + 0.2);
  };

  // Toggle Play / Mute
  const toggleSound = async () => {
    if (!audioCtxRef.current) {
      initSynth();
    }

    const ctx = audioCtxRef.current!;
    if (ctx.state === "suspended") {
      await ctx.resume();
    }

    if (isPlaying) {
      // Fade out background audio smoothly
      mainGain.current?.gain.setValueAtTime(mainGain.current.gain.value, ctx.currentTime);
      mainGain.current?.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
      setTimeout(() => {
        setIsPlaying(false);
      }, 500);
    } else {
      setIsPlaying(true);
      // Fade in background audio smoothly
      mainGain.current?.gain.setValueAtTime(0.001, ctx.currentTime);
      mainGain.current?.gain.exponentialRampToValueAtTime(0.7, ctx.currentTime + 1.0);
    }
  };

  // Listen to custom introComplete event to automatically start synthesizer music
  useEffect(() => {
    const handleIntroComplete = async () => {
      if (!audioCtxRef.current) {
        initSynth();
      }
      
      const ctx = audioCtxRef.current!;
      if (ctx.state === "suspended") {
        await ctx.resume();
      }

      setIsPlaying(true);

      // Fade in background audio smoothly
      mainGain.current?.gain.setValueAtTime(0.001, ctx.currentTime);
      mainGain.current?.gain.exponentialRampToValueAtTime(0.7, ctx.currentTime + 1.0);

      // Play the dramatic slash sound
      synthesizeSlash(ctx);
    };

    window.addEventListener("introComplete", handleIntroComplete);
    return () => {
      window.removeEventListener("introComplete", handleIntroComplete);
    };
  }, []);

  // Global Click Event Listener to Trigger Sword Whoosh
  useEffect(() => {
    const handleGlobalClick = () => {
      playSlashSound();
    };

    window.addEventListener("click", handleGlobalClick);
    return () => {
      window.removeEventListener("click", handleGlobalClick);
    };
  }, [playSlashSound]);

  return (
    <button
      onClick={(e) => {
        e.stopPropagation(); // Prevent trigger click noise on click itself
        toggleSound();
      }}
      className="fixed bottom-6 left-6 z-[9999] flex items-center gap-3 bg-black/85 px-4 py-2 border border-[#ff003c]/40 rounded-full hover:border-[#ff003c] transition-all duration-300 shadow-[0_0_15px_rgba(255,0,60,0.15)] group"
      aria-label="Toggle Sound"
    >
      {/* Sound Visualizer Bars when playing */}
      <div className="flex gap-[2px] items-center h-5 w-6">
        <span className={`w-[2px] bg-[#ff003c] rounded ${isPlaying ? "bar-active" : "h-1"}`} style={{ animationDelay: "0.1s" }} />
        <span className={`w-[2px] bg-[#9d00ff] rounded ${isPlaying ? "bar-active" : "h-1"}`} style={{ animationDelay: "0.3s" }} />
        <span className={`w-[2px] bg-[#ff003c] rounded ${isPlaying ? "bar-active" : "h-1"}`} style={{ animationDelay: "0.5s" }} />
        <span className={`w-[2px] bg-[#9d00ff] rounded ${isPlaying ? "bar-active" : "h-1"}`} style={{ animationDelay: "0.2s" }} />
      </div>

      <span className="text-xs uppercase tracking-[0.2em] font-epic text-gray-400 group-hover:text-white transition-colors select-none">
        {isPlaying ? "SOUND ON" : "SOUND MUTED"}
      </span>

      {isPlaying ? (
        <Volume2 className="w-4 h-4 text-[#ff003c] animate-pulse" />
      ) : (
        <VolumeX className="w-4 h-4 text-gray-500" />
      )}
    </button>
  );
}
export default SoundController;
