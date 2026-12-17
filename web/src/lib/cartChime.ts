/** Play a quiet, ascending two-note chime from the add-to-cart gesture. */
export function playCartChime() {
  try {
    const audio = new AudioContext();
    const start = audio.currentTime;
    const tone = audio.createOscillator();
    const volume = audio.createGain();
    tone.connect(volume).connect(audio.destination);

    tone.frequency.setValueAtTime(659, start);
    tone.frequency.setValueAtTime(880, start + 0.09);
    volume.gain.setValueAtTime(0, start);
    volume.gain.linearRampToValueAtTime(0.06, start + 0.012);
    volume.gain.exponentialRampToValueAtTime(0.001, start + 0.09);
    volume.gain.linearRampToValueAtTime(0.05, start + 0.105);
    volume.gain.exponentialRampToValueAtTime(0.0001, start + 0.32);

    tone.onended = () => void audio.close();
    tone.start(start);
    tone.stop(start + 0.33);
  } catch {
    // Browsers can restrict audio. The visual confirmation still works.
  }
}
