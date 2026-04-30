// Sample data: replace these entries with your actual filenames in assets/
const QUESTIONS = [
  {
    id: 1,
    image: "assets/mondai.png",
    audio: "assets/06.mp3",
    transcript: "栗山先輩から3千円を返してもらう。",
    options: [
      "栗山先輩から3千円を返してもらう",
      "栗山先輩に部費を払ってもらう",
      "男の学生から3千円を返してもらう",
      "男の学生の部費を代わりに払う",
    ],
    answerIndex: 0,
  },
];

let current = 0;
const audioEl = document.getElementById("audio");
const imgEl = document.getElementById("qImage");
const qIndexEl = document.getElementById("qIndex");
const playBtn = document.getElementById("playBtn");
const replayBtn = document.getElementById("replayBtn");
const revealBtn = document.getElementById("revealBtn");
const optionsWrap = document.getElementById("options");
const feedbackEl = document.getElementById("feedback");
const transcriptEl = document.getElementById("transcript");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

function renderQuestion(i) {
  const q = QUESTIONS[i];
  qIndexEl.textContent = `${i + 1} / ${QUESTIONS.length}`;
  imgEl.src = q.image;
  audioEl.src = q.audio;
  transcriptEl.textContent = q.transcript || "";
  transcriptEl.classList.add("hidden");
  feedbackEl.textContent = "";
  optionsWrap.innerHTML = "";
  const count = q.optionCount || 4;
  const labels = Array.from({ length: count }, (_, i) => String(i + 1));
  labels.forEach((label, idx) => {
    const d = document.createElement("div");
    d.className = "option";
    d.textContent = label;
    d.tabIndex = 0;
    d.addEventListener("click", () => selectOption(idx));
    d.addEventListener("keydown", (e) => {
      if (e.key === "Enter") selectOption(idx);
    });
    optionsWrap.appendChild(d);
  });
}

let selected = null;
function selectOption(idx) {
  selected = idx;
  [...optionsWrap.children].forEach((el, i) => {
    el.classList.toggle("selected", i === idx);
    el.classList.remove("correct", "wrong");
    el.classList.remove("fx-correct", "fx-wrong");
  });
  evaluateSelection();
}

playBtn.addEventListener("click", () => {
  audioEl.play();
});
replayBtn.addEventListener("click", () => {
  audioEl.currentTime = 0;
  audioEl.play();
});
revealBtn.addEventListener("click", () => {
  transcriptEl.classList.toggle("hidden");
});

function evaluateSelection() {
  const q = QUESTIONS[current];
  if (selected === null) {
    feedbackEl.textContent = "Please select an option.";
    return;
  }
  if (selected === q.answerIndex) {
    feedbackEl.textContent = "Correct ✅";
    const target = optionsWrap.children[selected];
    target.classList.add("correct");
    triggerFx(target, "fx-correct");
  } else {
    feedbackEl.textContent = "Wrong ✖️ — correct shown below";
    const wrong = optionsWrap.children[selected];
    const right = optionsWrap.children[q.answerIndex];
    wrong.classList.add("wrong");
    right.classList.add("correct");
    triggerFx(wrong, "fx-wrong");
    triggerFx(right, "fx-correct");
  }
}

function triggerFx(el, className) {
  el.classList.remove(className);
  void el.offsetWidth;
  el.classList.add(className);
}

prevBtn.addEventListener("click", () => {
  if (current > 0) {
    current--;
    selected = null;
    renderQuestion(current);
  }
});
nextBtn.addEventListener("click", () => {
  if (current < QUESTIONS.length - 1) {
    current++;
    selected = null;
    renderQuestion(current);
  }
});

// keyboard shortcuts: space to play, r to replay, n/p next prev
window.addEventListener("keydown", (e) => {
  if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
  if (e.key === " ") {
    e.preventDefault();
    audioEl.play();
  }
  if (e.key.toLowerCase() === "r") {
    audioEl.currentTime = 0;
    audioEl.play();
  }
  if (e.key.toLowerCase() === "n") {
    if (current < QUESTIONS.length - 1) {
      current++;
      selected = null;
      renderQuestion(current);
    }
  }
  if (e.key.toLowerCase() === "p") {
    if (current > 0) {
      current--;
      selected = null;
      renderQuestion(current);
    }
  }
});

// Init
renderQuestion(current);

/*
  Usage notes:
  - Put your audio and image files in the `assets/` folder.
  - Update the QUESTIONS array above to reflect your files and correct answers.
  - Example: { image: 'assets/q1.jpg', audio: 'assets/q1.mp3', transcript: '...', options: ['...'], answerIndex: 2 }
*/
