import { useEffect, useRef, useState } from "react";
import { readRecordingFiles, recordingFor, type RecordingFiles, type RecordingLine } from "./storyRecordings";

function signalNarration(playing: boolean) {
  window.dispatchEvent(new CustomEvent("adham-narration", { detail: playing }));
}

export function useNarrator(lines?: readonly RecordingLine[], silent = false) {
  const speechAvailable = !silent && typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  const [files, setFiles] = useState<RecordingFiles>({});
  const [recordingStatus, setRecordingStatus] = useState<"idle" | "loading" | "ready" | "unavailable">("idle");
  const available = speechAvailable || Object.keys(files).length > 0;
  const [enabled, setEnabled] = useState(true);
  const [status, setStatus] = useState<"idle" | "speaking" | "paused" | "error">("idle");
  const enabledRef = useRef(true);
  const generation = useRef(0);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hasLines = Boolean(lines?.length);
  useEffect(() => {
    if (!hasLines) return;
    let active = true;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 8000);
    setRecordingStatus("loading");
    void fetch("/voiceover/manifest.json", { signal: controller.signal, cache: "no-store" }).then(response => {
      if (!response.ok) throw new Error("Voice recording manifest unavailable");
      return response.json();
    }).then(value => {
      if (!active) return;
      const next = readRecordingFiles(value);
      setFiles(next);
      setRecordingStatus(Object.keys(next).length ? "ready" : "unavailable");
    }).catch(() => { if (active) setRecordingStatus("unavailable"); })
      .finally(() => window.clearTimeout(timeout));
    return () => { active = false; controller.abort(); window.clearTimeout(timeout); };
  }, [hasLines]);

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
      audioRef.current.pause();
      audioRef.current = null;
    }
  };

  const stop = () => {
    generation.current++;
    stopAudio();
    if (speechAvailable) window.speechSynthesis.cancel();
    utteranceRef.current = null;
    signalNarration(false);
    setStatus("idle");
  };
  const speak = (text: string, force = false) => {
    if (silent || (!enabledRef.current && !force) || !text) return;
    const source = lines ? recordingFor(text, lines, files) : null;
    if (source) {
      const id = ++generation.current;
      stopAudio();
      if (speechAvailable) window.speechSynthesis.cancel();
      const audio = new Audio(source);
      audio.preload = "auto";
      audio.volume = 1;
      audioRef.current = audio;
      let settled = false;
      const failed = () => {
        if (settled || id !== generation.current) return;
        settled = true;
        stopAudio();
        if (speechAvailable) speakSynthetic(text);
        else { signalNarration(false); setStatus("error"); }
      };
      audio.onended = () => {
        if (id === generation.current && !settled) { settled = true; stopAudio(); signalNarration(false); setStatus("idle"); }
      };
      audio.onerror = failed;
      setStatus("speaking"); signalNarration(true);
      void audio.play().catch(failed);
      return;
    }
    speakSynthetic(text);
  };
  const speakSynthetic = (text: string) => {
    if (!speechAvailable) { signalNarration(false); setStatus("error"); return; }
    stopAudio();
    const synth = window.speechSynthesis;
    const id = ++generation.current;
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "ar-EG";
    const voices = synth.getVoices();
    const voice = voices.find(v => /^ar[-_]EG/i.test(v.lang)) ?? voices.find(v => /^ar\b/i.test(v.lang));
    if (voice) { utterance.voice = voice; utterance.lang = voice.lang; }
    utterance.rate = .88;
    utterance.pitch = 1;
    utterance.onstart = () => { if (id === generation.current) { signalNarration(true); setStatus("speaking"); } };
    utterance.onend = () => { if (id === generation.current) { utteranceRef.current = null; signalNarration(false); setStatus("idle"); } };
    utterance.onerror = () => { if (id === generation.current) { utteranceRef.current = null; signalNarration(false); setStatus("error"); } };
    utteranceRef.current = utterance;
    setStatus("speaking");
    signalNarration(true);
    synth.speak(utterance);
  };
  const toggle = (text: string) => {
    const next = !enabledRef.current;
    enabledRef.current = next;
    setEnabled(next);
    if (next) speak(text);
    else stop();
  };
  const pauseOrResume = () => {
    if (!available) return;
    if (status === "paused") {
      if (audioRef.current) void audioRef.current.play().catch(() => { stopAudio(); signalNarration(false); setStatus("error"); });
      else if (speechAvailable) window.speechSynthesis.resume();
      signalNarration(true); setStatus("speaking");
    } else if (status === "speaking") {
      if (audioRef.current) audioRef.current.pause();
      else if (speechAvailable) window.speechSynthesis.pause();
      signalNarration(false); setStatus("paused");
    }
  };
  useEffect(() => () => {
    generation.current++;
    stopAudio();
    if (speechAvailable) window.speechSynthesis.cancel();
    utteranceRef.current = null;
    signalNarration(false);
  }, [speechAvailable]);
  useEffect(() => {
    const stopWhenHidden = () => {
      if (document.visibilityState === "hidden" && status !== "idle") stop();
    };
    document.addEventListener("visibilitychange", stopWhenHidden);
    window.addEventListener("pagehide", stop);
    return () => {
      document.removeEventListener("visibilitychange", stopWhenHidden);
      window.removeEventListener("pagehide", stop);
    };
  }, [status]);
  return { available, enabled, status, recordingStatus, speak, stop, toggle, pauseOrResume };
}
