/** Device-voice fallback until recorded audio exists (AGENT.md §10). One sound at a time. */
export function speak(text: string) {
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
