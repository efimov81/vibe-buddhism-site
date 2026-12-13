import { element as $ } from "./dom.js";
const recordEvent = window.trackVibe ?? (() => {});
const sayings = Array.from(document.querySelectorAll<HTMLSpanElement>("#wisdom blockquote span"));
// Shuffle once so going back always retraces the same cycle.
for (let i = sayings.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [sayings[i], sayings[j]] = [sayings[j], sayings[i]];
}
const position = (n: number) => String(n).padStart(2, "0");
let index = 0;
function showQuote(delta: number) {
  index = (index + delta + sayings.length) % sayings.length;
  sayings.forEach((item, i) => (item.hidden = i !== index));
  $("output").textContent = position(index + 1) + " / " + position(sayings.length);
}
showQuote(0);
$("#prev").onclick = () => showQuote(-1);
$("#next").onclick = () => {
  showQuote(1);
  recordEvent("wisdom_next");
};
const issue = $<HTMLSelectElement>("#issue");
issue.onchange = () => {
  $("#oracle blockquote").textContent = issue.selectedOptions[0]?.dataset.answer || "";
  if (issue.value) recordEvent("oracle_question_selected", { problem_id: issue.value });
};
const dialog = $<HTMLDialogElement>("dialog");
function meditate(release: boolean) {
  dialog.classList.toggle("release", release);
  const messages = dialog.dataset;
  $("dialog h3").textContent = (release ? messages.project : messages.awake) ?? "";
  $("dialog p").textContent = (release ? messages.released : messages.browser) ?? "";
  dialog.showModal();
}
$("#release").onclick = () => {
  meditate(true);
  recordEvent("project_released");
};
$("#finish").onclick = () => {
  meditate(false);
  recordEvent("enlightenment_achieved");
};
let audio: AudioContext | null = null;
let timer: number | undefined;
function bowl(context: AudioContext) {
  for (const frequency of [220, 221, 440, 662]) {
    const tone = context.createOscillator(),
      gain = context.createGain(),
      now = context.currentTime;
    tone.frequency.value = frequency;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(10 / frequency, now + 0.25);
    gain.gain.exponentialRampToValueAtTime(0.00001, now + 12);
    tone.connect(gain).connect(context.destination);
    tone.start();
    tone.stop(now + 12);
  }
}
$("#sound").onclick = () => {
  if (audio) {
    clearInterval(timer);
    audio.close();
    audio = null;
  } else {
    audio = new AudioContext();
    bowl(audio);
    recordEvent("sound_enabled");
    timer = window.setInterval(bowl, 14000, audio);
  }
  $("#sound").setAttribute("aria-pressed", String(Boolean(audio)));
  $("#sound span").textContent = (audio ? $("#sound").dataset.on : $("#sound").dataset.off) ?? "";
};
