const recordEvent = window.trackVibe ?? (() => {});
const $ = (selector) => document.querySelector(selector);
const sayings = Array.from(document.querySelectorAll("#wisdom blockquote span"));
// Shuffle once so going back always retraces the same cycle.
for (let i = sayings.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [sayings[i], sayings[j]] = [sayings[j], sayings[i]];
}
const position = (n) => String(n).padStart(2, "0");
let index = 0;
function showQuote(delta) {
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
const issue = $("#issue");
issue.onchange = () => {
  $("#oracle blockquote").textContent = issue.selectedOptions[0]?.dataset.answer || "";
  if (issue.value) recordEvent("oracle_question_selected", { problem_id: issue.value });
};
function toggleMenu(open) {
  $("nav").classList.toggle("open", open);
  $("#menu").setAttribute("aria-expanded", String(open));
  $("#menu").textContent = open ? "×" : "☰";
}
$("#menu").onclick = () => toggleMenu(!$("nav").classList.contains("open"));
$("nav").onclick = () => toggleMenu(false);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") toggleMenu(false);
});
const dialog = $("dialog");
function meditate(release) {
  dialog.classList.toggle("release", release);
  const messages = dialog.dataset;
  $("dialog h3").textContent = release ? messages.project : messages.awake;
  $("dialog p").textContent = release ? messages.released : messages.browser;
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
let audio, timer;
function bowl() {
  for (const frequency of [220, 221, 440, 662]) {
    const tone = audio.createOscillator(),
      gain = audio.createGain(),
      now = audio.currentTime;
    tone.frequency.value = frequency;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(10 / frequency, now + 0.25);
    gain.gain.exponentialRampToValueAtTime(0.00001, now + 12);
    tone.connect(gain).connect(audio.destination);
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
    bowl();
    recordEvent("sound_enabled");
    timer = setInterval(bowl, 14000);
  }
  $("#sound").setAttribute("aria-pressed", String(Boolean(audio)));
  $("#sound span").textContent = audio ? $("#sound").dataset.on : $("#sound").dataset.off;
};
