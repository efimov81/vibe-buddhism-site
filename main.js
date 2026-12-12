/* global trackVibe */
const $ = (selector) => document.querySelector(selector);
const steps = [
  ["намерение", "Сформулируй промпт, не отягощая его деталями."],
  ["архитектура", "Архитектура возникнет сама, когда придёт её время."],
  ["действие", "Нажми Accept All."],
  ["усилие", "Повторяй промпт до достижения желаемого состояния."],
  ["речь", "Не обвиняй агента. Уточняй контекст."],
  ["внимание", "Наблюдай за расходом токенов, не привязываясь к результату."],
  ["сосредоточение", "Не открывай git diff без духовной необходимости."],
  ["освобождение", "Если данные удалились, отпусти их."],
];
for (const [title, description] of steps) {
  const row = document.createElement("li");
  row.textContent =
    (["архитектура", "речь"].includes(title) ? "Правильная " : "Правильное ") +
    title;
  const detail = document.createElement("span");
  detail.textContent = description;
  row.append(detail);
  $("ol").append(row);
}
const sayings = [
  "Если данные удалились — отпусти.",
  "Если компонент задублировался — прими его таким, какой он есть.",
  "Если тесты зелёные — не привязывайся к объективной реальности.",
  "Ошибка существует лишь до тех пор, пока существует тест, способный её обнаружить.",
  "Не ищи причину падения системы. Ищи возможность начать заново.",
  "Резервная копия — проявление страха перед непостоянством.",
  "Пустой контекст — чистый разум.",
  "Тот, кто исчерпал лимит токенов, обрёл внутреннюю тишину.",
];
let index = 0;
function showQuote(delta) {
  index = (index + delta + sayings.length) % sayings.length;
  $("#wisdom blockquote").textContent = "«" + sayings[index] + "»";
  $("output").textContent = "0" + (index + 1) + " / 08";
}
showQuote(0);
$("#prev").onclick = () => showQuote(-1);
$("#next").onclick = () => {
  showQuote(1);
  trackVibe("wisdom_next");
};
const oracle = {
  agent_broke_project: {
    title: "Агент сломал проект",
    answer:
      "Чтобы построить новое, необходимо освободиться от старого. Поблагодари агента за предоставленную возможность.",
  },
  data_lost: {
    title: "Исчезли данные",
    answer:
      "Ты пришёл в этот мир с пустой базой. Сегодня ты вернулся к истокам.",
  },
  token_limit: {
    title: "Не хватает токенов",
    answer:
      "Сядь в тишине. Дыши ровно. Через пять часов Вселенная вновь позволит тебе задать вопрос.",
  },
  tests_failed: {
    title: "Тесты не проходят",
    answer:
      "Тест ожидает одного. Программа делает другое. Кто из них первым откажется от своих ожиданий?",
  },
  client_unhappy: {
    title: "Заказчик недоволен",
    answer:
      "Покажи ему первую версию технического задания. Пусть и он вспомнит, каким был в начале пути.",
  },
  spaghetti_architecture: {
    title: "Архитектура превратилась в лапшу",
    answer:
      "Не тяни за одну нить. На другом конце может оказаться авторизация.",
  },
};
const issue = $("#issue");
for (const key of Object.keys(oracle))
  issue.add(new Option(oracle[key].title, key));
issue.onchange = () => {
  $("#oracle blockquote").textContent = oracle[issue.value]?.answer || "";
  if (issue.value)
    trackVibe("oracle_question_selected", { problem_id: issue.value });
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
  $("dialog h3").textContent = release
    ? "Мой проект"
    : "Ты уже просветлён. Все проверки прошли успешно";
  $("dialog p").textContent = release
    ? "Проект отпущен. Файлы остались на месте."
    : "Браузерную проверку не проводили";
  dialog.showModal();
}
$("#release").onclick = () => {
  meditate(true);
  trackVibe("project_released");
};
$("#finish").onclick = () => {
  meditate(false);
  trackVibe("enlightenment_achieved");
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
    trackVibe("sound_enabled");
    timer = setInterval(bowl, 14000);
  }
  $("#sound").setAttribute("aria-pressed", String(Boolean(audio)));
  $("#sound span").textContent = audio ? "Звук вкл." : "Звук выкл.";
};
