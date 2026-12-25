

const $ = (id) => document.getElementById(id);

// MAGIC PARTICLES
const magicBg = $("magicBg");

for (let i = 0; i < 65; i++) {
  const particle = document.createElement("span");
  particle.className = "particle";
  particle.style.left = Math.random() * 100 + "%";
  particle.style.animationDuration = (5 + Math.random() * 10) + "s";
  particle.style.animationDelay = (Math.random() * 10) + "s";
  particle.style.width = (2 + Math.random() * 4) + "px";
  particle.style.height = particle.style.width;
  magicBg.appendChild(particle);
}

// MAGIC CURSOR
const cursorGlow = $("cursorGlow");

document.addEventListener("mousemove", (e) => {
  cursorGlow.style.left = e.clientX + "px";
  cursorGlow.style.top = e.clientY + "px";

  const spark = document.createElement("span");
  spark.className = "particle";
  spark.style.position = "fixed";
  spark.style.left = e.clientX + "px";
  spark.style.top = e.clientY + "px";
  spark.style.animation = "sparkFade .8s forwards";
  document.body.appendChild(spark);

  setTimeout(() => spark.remove(), 800);
});

// ADD SPARK ANIMATION
const sparkStyle = document.createElement("style");
sparkStyle.textContent = `
@keyframes sparkFade {
  from { opacity: 1; transform: scale(1); }
  to { opacity: 0; transform: translateY(-25px) scale(0); }
}`;
document.head.appendChild(sparkStyle);

// PAGE NAVIGATION
function showPage(pageId) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.page === pageId);
  });

  $(pageId).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
  magicFlash();
}

document.querySelectorAll(".nav-btn").forEach(btn => {
  btn.addEventListener("click", () => showPage(btn.dataset.page));
});

document.querySelectorAll("[data-go]").forEach(card => {
  card.addEventListener("click", () => showPage(card.dataset.go));
});

function magicFlash() {
  const flash = $("spellFlash");
  flash.classList.remove("active");
  void flash.offsetWidth;
  flash.classList.add("active");
}

// VOCABULARY
const vocabulary = {
  beginner: [
    ["Wizard", "Ҷодугар", "Harry is a young wizard."],
    ["Witch", "Ҷодугарзан", "Hermione is a clever witch."],
    ["Magic", "Ҷоду", "Magic is everywhere at Hogwarts."],
    ["School", "Мактаб", "Hogwarts is a special school."],
    ["Friend", "Дӯст", "Ron is Harry's friend."],
    ["Teacher", "Муаллим", "Dumbledore is a wise teacher."],
    ["Book", "Китоб", "Hermione loves reading books."],
    ["Castle", "Қаср", "Hogwarts is a huge castle."],
    ["Owl", "Бум", "Harry has a pet owl."],
    ["Train", "Қатора", "The students travel by train."]
  ],

  elementary: [
    ["Wand", "Асои ҷодугарӣ", "A wizard uses a wand."],
    ["Spell", "Ҷоду / афсун", "Harry learns a new spell."],
    ["Potion", "Доруи ҷодугарӣ", "They study magical potions."],
    ["Broomstick", "Ҷорӯби парвозкунанда", "Harry flies on a broomstick."],
    ["Invisible", "Нонамоён", "The cloak makes him invisible."],
    ["Enemy", "Душман", "Voldemort is Harry's enemy."],
    ["Brave", "Ҷасур", "Harry is a brave boy."],
    ["Dangerous", "Хатарнок", "The forest can be dangerous."],
    ["Secret", "Сир", "The castle has many secrets."],
    ["Journey", "Сафар", "Harry begins a magical journey."]
  ],

  pre: [
    ["Forbidden", "Манъшуда", "They enter a forbidden area."],
    ["Courage", "Ҷасорат", "It takes courage to face danger."],
    ["Mysterious", "Асроромез", "The room looks mysterious."],
    ["Ancient", "Қадимӣ", "Hogwarts has an ancient history."],
    ["Discover", "Кашф кардан", "They discover a hidden room."],
    ["Protect", "Муҳофизат кардан", "Friends protect each other."],
    ["Loyalty", "Садоқат", "Loyalty is important in friendship."],
    ["Escape", "Фирор кардан", "They try to escape."],
    ["Creature", "Махлуқ", "A strange creature appears."],
    ["Wisdom", "Хирад", "Dumbledore shares his wisdom."]
  ],

  intermediate: [
    ["Determination", "Қатъият", "Harry shows great determination."],
    ["Betrayal", "Хиёнат", "The story includes betrayal."],
    ["Sacrifice", "Фидокорӣ", "The characters make sacrifices."],
    ["Consequence", "Оқибат", "Every choice has a consequence."],
    ["Reluctant", "Бемайл / нохоҳам", "He is reluctant to leave."],
    ["Confront", "Рӯ ба рӯ шудан", "Harry must confront his fears."],
    ["Overcome", "Ғолиб омадан", "They overcome many challenges."],
    ["Threat", "Таҳдид", "A new threat appears."],
    ["Destiny", "Тақдир", "He thinks about his destiny."],
    ["Resilience", "Устуворӣ", "Resilience helps them continue."]
  ]
};

let currentLevel = "beginner";
let wordIndex = 0;
let learned = JSON.parse(localStorage.getItem("learnedWords") || "[]");
let revealed = false;

function renderWord() {
  const words = vocabulary[currentLevel];
  const word = words[wordIndex];

  $("wordNumber").textContent = `WORD ${wordIndex + 1} / ${words.length}`;
  $("englishWord").textContent = word[0];
  $("translation").textContent = revealed ? word[1] : "••••••••";
  $("wordExample").textContent = revealed ? "Example: " + word[2] : "Try to guess the meaning!";
  $("wordHint").textContent = revealed ? "Translation revealed" : "Tap to reveal translation";
  $("revealBtn").textContent = revealed ? "Hide translation" : "Show translation";

  updateProgress();
}

function updateProgress() {
  $("learnedCount").textContent = learned.length;
  $("homeWords").textContent = learned.length;
  $("homeScore").textContent = localStorage.getItem("bestScore") || 0;

  const total = Object.values(vocabulary).reduce((sum, arr) => sum + arr.length, 0);
  $("homeProgress").style.width = Math.min(100, learned.length / total * 100) + "%";
}

document.querySelectorAll(".level-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    currentLevel = btn.dataset.level;
    wordIndex = 0;
    revealed = false;

    document.querySelectorAll(".level-btn").forEach(b => b.classList.remove("selected"));
    btn.classList.add("selected");

    renderWord();
    magicFlash();
  });
});

$("revealBtn").addEventListener("click", () => {
  revealed = !revealed;
  renderWord();

  if (revealed) {
    const word = vocabulary[currentLevel][wordIndex][0];
    if (!learned.includes(word)) {
      learned.push(word);
      localStorage.setItem("learnedWords", JSON.stringify(learned));
    }
  }
});

$("nextWord").addEventListener("click", () => {
  const words = vocabulary[currentLevel];
  wordIndex = (wordIndex + 1) % words.length;
  revealed = false;
  renderWord();
  magicFlash();
});

// MOVIE QUIZ
const questions = [
  {
    q: "What is the name of Harry's owl?",
    a: ["Crookshanks", "Hedwig", "Scabbers", "Fawkes"],
    correct: 1
  },
  {
    q: "What is the name of the school Harry attends?",
    a: ["Beauxbatons", "Durmstrang", "Hogwarts", "Ilvermorny"],
    correct: 2
  },
  {
    q: "Who is Harry's best friend with red hair?",
    a: ["Neville", "Draco", "Cedric", "Ron"],
    correct: 3
  },
  {
    q: "What position does Harry play in Quidditch?",
    a: ["Keeper", "Seeker", "Beater", "Chaser"],
    correct: 1
  },
  {
    q: "What is the name of Hermione's cat?",
    a: ["Crookshanks", "Hedwig", "Fang", "Norbert"],
    correct: 0
  },
  {
    q: "Who is the headmaster of Hogwarts for much of the series?",
    a: ["Snape", "Hagrid", "Dumbledore", "Lupin"],
    correct: 2
  },
  {
    q: "Which house is Harry sorted into?",
    a: ["Slytherin", "Ravenclaw", "Hufflepuff", "Gryffindor"],
    correct: 3
  },
  {
    q: "What is the name of the train that takes students to Hogwarts?",
    a: ["The Hogwarts Express", "The Magic Express", "The Red Train", "The Wizard Train"],
    correct: 0
  },
  {
    q: "Who is Ron Weasley's sister?",
    a: ["Luna", "Ginny", "Cho", "Lavender"],
    correct: 1
  },
  {
    q: "What is the name of Harry's godfather?",
    a: ["Arthur Weasley", "Lucius Malfoy", "Sirius Black", "Remus Lupin"],
    correct: 2
  }
];

let quizIndex = 0;
let score = 0;
let answered = false;

function startQuiz() {
  quizIndex = 0;
  score = 0;
  answered = false;

  $("quizCard").classList.remove("hidden");
  $("quizResult").classList.add("hidden");

  renderQuestion();
}

function renderQuestion() {
  const q = questions[quizIndex];

  $("questionNumber").textContent = `QUESTION ${quizIndex + 1} / ${questions.length}`;
  $("quizScore").textContent = `Score: ${score}`;
  $("questionText").textContent = q.q;
  $("quizFeedback").textContent = "";
  $("nextQuestion").classList.add("hidden");
  $("quizProgress").style.width = (quizIndex / questions.length * 100) + "%";

  const answers = $("answers");
  answers.innerHTML = "";

  q.a.forEach((answer, index) => {
    const btn = document.createElement("button");
    btn.className = "answer-btn";
    btn.textContent = `${String.fromCharCode(65 + index)}. ${answer}`;

    btn.addEventListener("click", () => checkAnswer(index, btn));
    answers.appendChild(btn);
  });

  answered = false;
}

function checkAnswer(index, selectedButton) {
  if (answered) return;
  answered = true;

  const q = questions[quizIndex];
  const buttons = document.querySelectorAll(".answer-btn");

  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.correct) btn.classList.add("correct");
  });

  if (index === q.correct) {
    score++;
    $("quizFeedback").textContent = "✨ Excellent! Correct answer!";
    magicFlash();
  } else {
    selectedButton.classList.add("wrong");
    $("quizFeedback").textContent = "Not quite! The correct answer is " + q.a[q.correct] + ".";
  }

  $("quizScore").textContent = `Score: ${score}`;
  $("nextQuestion").classList.remove("hidden");
}

$("nextQuestion").addEventListener("click", () => {
  quizIndex++;

  if (quizIndex < questions.length) {
    renderQuestion();
  } else {
    finishQuiz();
  }
});

function finishQuiz() {
  $("quizCard").classList.add("hidden");
  $("quizResult").classList.remove("hidden");

  $("quizProgress").style.width = "100%";

  $("resultText").textContent =
    `You scored ${score} out of ${questions.length}! ` +
    (score >= 8 ? "Amazing! You are a Hogwarts expert! 🏆" :
     score >= 5 ? "Good job! Keep learning! ✨" :
     "Keep practicing, young wizard! 🪄");

  const best = Number(localStorage.getItem("bestScore") || 0);
  if (score > best) {
    localStorage.setItem("bestScore", score);
  }

  updateProgress();
  magicFlash();
}

$("restartQuiz").addEventListener("click", startQuiz);

// MAGIC SPELLS
const spells = [
  ["Lumos", "Нур пайдо мекунад", "A spell that creates light."],
  ["Nox", "Нурро хомӯш мекунад", "A spell that turns off the wand light."],
  ["Accio", "Чизеро ба худ мекашад", "A summoning charm."],
  ["Alohomora", "Қулфро мекушояд", "A spell used to unlock doors."],
  ["Expelliarmus", "Силоҳро аз даст меафтонад", "A disarming spell."],
  ["Expecto Patronum", "Ҳимоятгари ҷодугарӣ", "A charm that produces a Patronus."],
  ["Wingardium Leviosa", "Чизро парвоз медиҳад", "A charm that makes objects levitate."]
];

spells.forEach(spell => {
  const card = document.createElement("div");
  card.className = "spell-card";

  const name = document.createElement("h3");
  name.textContent = "✨ " + spell[0];

  const meaning = document.createElement("p");
  meaning.className = "spell-meaning";
  meaning.textContent = spell[1];

  const description = document.createElement("p");
  description.textContent = spell[2];

  const button = document.createElement("button");
  button.className = "secondary-button";
  button.textContent = "Cast spell ✨";
  button.addEventListener("click", magicFlash);

  card.append(name, meaning, description, button);
  $("spellsGrid").appendChild(card);
});

// INITIALIZE
renderWord();
updateProgress();
startQuiz();
