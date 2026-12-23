let currentAudio: HTMLAudioElement | null = null;

function audioKey(text: string): string {
  return Array.from(text).map((c) => c.codePointAt(0)!.toString(16)).join('-');
}

function speakFallback(text: string) {
  const status = document.getElementById('audio-status');
  const synth = window.speechSynthesis;
  const voice = synth?.getVoices().find((v) => /^zh([-_](CN|Hans))?/i.test(v.lang) && !/HK|TW/i.test(v.lang));
  if (!synth || (synth.getVoices().length && !voice)) {
    if (status) status.textContent = 'No Mandarin voice was found on this device, so audio cannot play.';
    return;
  }
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'zh-CN';
  u.rate = 0.8;
  if (voice) u.voice = voice;
  synth.speak(u);
}

/** Plays pre-generated Mandarin MP3 audio, falling back to device speechSynthesis. One sound at a time. */
export function speak(text: string) {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }
  window.speechSynthesis?.cancel();

  const audio = new Audio(`/audio/zh/${audioKey(text)}.mp3`);
  currentAudio = audio;
  audio.play().catch(() => {
    if (currentAudio === audio) speakFallback(text);
  });
}
