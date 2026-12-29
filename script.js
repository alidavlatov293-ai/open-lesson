
// ---------- VOCABULARY: ["english", "тоҷикӣ"] ----------
const WORDS = {
  beginner: [
    ["apple", "себ"],
    ["banana", "банан"],
    ["bread", "нон"],
    ["milk", "шир"],
    ["water", "об"],
    ["egg", "тухм"],
    ["cat", "гурба"],
    ["dog", "саг"],
    ["cow", "гов"],
    ["horse", "асп"],
    ["fish", "моҳӣ"],
    ["bird", "парранда"],
    ["house", "хона"],
    ["door", "дар"],
    ["window", "тиреза"],
    ["chair", "курсӣ"],
    ["bed", "кат"],
    ["book", "китоб"],
    ["pen", "ручка"],
    ["school", "мактаб"],
    ["car", "мошин"],
    ["bus", "автобус"],
    ["ball", "тӯб"],
    ["sun", "офтоб"],
    ["moon", "моҳ"],
    ["tree", "дарахт"],
    ["flower", "гул"],
    ["hand", "даст"],
    ["eye", "чашм"],
    ["shoe", "пойафзол"],
  ],
  elementary: [
    ["carrot", "сабзӣ"],
    ["strawberry", "қулфинай"],
    ["cheese", "панир"],
    ["watermelon", "тарбуз"],
    ["breakfast", "наҳорӣ"],
    ["elephant", "фил"],
    ["monkey", "маймун"],
    ["lion", "шер"],
    ["rabbit", "харгӯш"],
    ["butterfly", "шапалак"],
    ["hospital", "беморхона"],
    ["library", "китобхона"],
    ["bridge", "пул (кӯпрук)"],
    ["mountain", "кӯҳ"],
    ["beach", "соҳил"],
    ["airplane", "ҳавопаймо"],
    ["bicycle", "дучарха"],
    ["ship", "киштӣ"],
    ["umbrella", "чатр"],
    ["suitcase", "ҷомадон"],
    ["computer", "компютер"],
    ["camera", "аксбардорак"],
    ["key", "калид"],
    ["mirror", "оина"],
    ["rain", "борон"],
    ["snow", "барф"],
    ["rainbow", "рангинкамон"],
    ["doctor", "духтур"],
    ["cook", "ошпаз"],
    ["farmer", "деҳқон"],
  ],
};

// ---------- MAGICAL WORDS: [picture, word, meaning] ----------
const MAGIC = [
  { emoji: '🪄', en: 'wand', meaning: 'A thin magic stick that wizards use.' },
  { emoji: '🧹', en: 'broom', meaning: 'A long brush. Witches fly on it.' },
  { emoji: '🦉', en: 'owl', meaning: 'A night bird that carries letters for wizards.' },
  { emoji: '🎩', en: 'hat', meaning: 'A wizard wears it on the head.' },
  { emoji: '🧪', en: 'potion', meaning: 'A magic drink.' },
  { emoji: '🔮', en: 'crystal ball', meaning: 'A glass ball used to see the future.' },
  { emoji: '🦄', en: 'unicorn', meaning: 'A magic horse with one horn.' },
  { emoji: '👑', en: 'crown', meaning: 'A king or queen wears it on the head.' },
  { emoji: '🗡️', en: 'sword', meaning: 'A long sharp weapon used by knights.' },
  { emoji: '📜', en: 'scroll', meaning: 'A long roll of paper with writing.' },
  { emoji: '⏳', en: 'hourglass', meaning: 'Sand falls in it to measure time.' },
  { emoji: '🪞', en: 'mirror', meaning: 'You look in it to see yourself.' },
];

const $ = id => document.getElementById(id);
const shuffle = a => {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

function makeCard(front, back) {
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `<div class="inner"><div class="face">${front}</div><div class="face back">${back}</div></div>`;
  return card;
}
const picHTML = w => `<span class="emoji">${w.emoji}</span>`;
const wordHTML = w => `<span class="word">${w.en}</span>`;

// ---------- VOCABULARY: word + 4 translations ----------
let level = 'beginner';
let waiting;

function startVocab() {
  clearTimeout(waiting);
  const list = shuffle(WORDS[level]);
  let index = 0, score = 0;

  function question() {
    $('options').innerHTML = '';
    $('vMessage').textContent = '';
    if (index === list.length) {
      $('vCount').textContent = '🏆 Finished!';
      $('vWord').textContent = `${score} / ${list.length}`;
      const again = document.createElement('button');
      again.className = 'btn gold';
      again.textContent = 'Play Again';
      again.onclick = startVocab;
      $('options').appendChild(again);
      return;
    }
    const [en, right] = list[index];
    $('vCount').textContent = `${level.toUpperCase()} • ${index + 1} / ${list.length} • Score: ${score}`;
    $('vWord').textContent = en;

    const wrong = shuffle(WORDS[level].map(p => p[1]).filter(t => t !== right)).slice(0, 3);
    shuffle([right, ...wrong]).forEach(text => {
      const b = document.createElement('button');
      b.className = 'btn';
      b.textContent = text;
      b.onclick = () => {
        [...$('options').children].forEach(x => {
          x.disabled = true;
          if (x.textContent === right) x.classList.add('right');
        });
        if (text === right) score++;
        else b.classList.add('wrong');
        $('vMessage').textContent = text === right ? '✨ Correct!' : '❌ Wrong!';
        index++;
        waiting = setTimeout(question, 1300);
      };
      $('options').appendChild(b);
    });
  }
  question();
}

document.querySelectorAll('.level').forEach(b => b.onclick = () => {
  level = b.dataset.level;
  $('choose').classList.add('hidden');
  $('study').classList.remove('hidden');
  startVocab();
});
$('backBtn').onclick = () => {
  clearTimeout(waiting);
  $('study').classList.add('hidden');
  $('choose').classList.remove('hidden');
};

// ---------- ONE CARD AT A TIME ----------
function viewer(box, list, label) {
  let i = 0;
  function draw() {
    const w = list[i];
    box.innerHTML = `
      <p class="count"><b>${String(i + 1).padStart(2, '0')}</b><span></span>${list.length} ${label}</p>
      <div class="card big"><div class="inner">
        <div class="face">
          <span class="emoji">${w.emoji}</span>
          <span class="word">${w.en}</span>
          <span class="hint">Click to discover its meaning.</span>
          <span class="turn">↻ TURN CARD</span>
        </div>
        <div class="face back">
          <span class="tag">✦ WORD DISCOVERED ✦</span>
          <span class="word">${w.en}</span>
          <span class="tag">ENGLISH MEANING</span>
          <span class="meaning">${w.meaning}</span>
          <span class="turn">↻ TURN BACK</span>
        </div>
      </div></div>
      <div class="actions center">
        <button class="btn prev">← Previous</button>
        <button class="btn gold next">Next →</button>
      </div>`;
    const card = box.querySelector('.card');
    card.onclick = () => card.classList.toggle('flip');
    const prev = box.querySelector('.prev'), next = box.querySelector('.next');
    prev.disabled = i === 0;
    next.disabled = i === list.length - 1;
    prev.onclick = () => { i--; draw(); };
    next.onclick = () => { i++; draw(); };
  }
  draw();
}

// ---------- MOVIE QUIZ (javobi durust avval ast) ----------
const QUIZ = [
  ['What is the name of the wizarding school?', 'Hogwarts', 'Narnia', 'Oxford'],
  ["What is the name of Harry's owl?", 'Hedwig', 'Errol', 'Crookshanks'],
  ['Which house is Harry in?', 'Gryffindor', 'Slytherin', 'Ravenclaw'],
  ['What sport is played on brooms?', 'Quidditch', 'Football', 'Tennis'],
  ['Who is the headmaster in the first film?', 'Dumbledore', 'Snape', 'Hagrid'],
  ['What is the name of the train to school?', 'Hogwarts Express', 'Magic Line', 'Night Train'],
  ["What shape is Harry's scar?", 'Lightning', 'Star', 'Moon'],
  ["What is the name of Ron's rat?", 'Scabbers', 'Fang', 'Dobby'],
  ['Who says "It\'s LeviOsa, not LevioSA"?', 'Hermione', 'Luna', 'Ginny'],
  ['What is the small golden ball called?', 'Snitch', 'Bludger', 'Quaffle']
];
let number = 0, points = 0;

function quizQuestion() {
  $('answers').innerHTML = '';
  $('qMessage').textContent = '';
  if (number === QUIZ.length) {
    $('qTitle').textContent = `Your score: ${points} / ${QUIZ.length}`;
    const again = document.createElement('button');
    again.className = 'btn gold';
    again.textContent = 'Play Again';
    again.onclick = () => { number = 0; points = 0; quizQuestion(); };
    $('answers').appendChild(again);
    return;
  }
  const [question, right, ...wrong] = QUIZ[number];
  $('qTitle').textContent = `${number + 1}. ${question}`;
  shuffle([right, ...wrong]).forEach(text => {
    const b = document.createElement('button');
    b.className = 'btn';
    b.textContent = text;
    b.onclick = () => {
      const all = [...$('answers').children];
      all.forEach(x => { x.disabled = true; if (x.textContent === right) x.classList.add('right'); });
      if (text === right) points++;
      else b.classList.add('wrong');
      $('qMessage').textContent = text === right ? '✨ Correct!' : '❌ Wrong!';
      number++;
      setTimeout(quizQuestion, 1500);
    };
    $('answers').appendChild(b);
  });
}

// ---------- MAGICAL WORDS: find two equal pictures ----------
let pairWait;
function pairsMode() {
  clearTimeout(pairWait);
  $('mBoard').innerHTML = '';
  $('mMessage').textContent = '';
  $('mTitle').textContent = 'Find the pairs: 0 / 8';
  const chosen = shuffle(MAGIC).slice(0, 8);
  let first = null, locked = false, found = 0;

  shuffle([...chosen, ...chosen]).forEach(w => {
    const card = makeCard('<span class="emoji">✨</span>', picHTML(w) + wordHTML(w));
    card.onclick = () => {
      if (locked || card.classList.contains('flip')) return;
      card.classList.add('flip');
      if (!first) { first = { card, w }; return; }
      const other = first;
      first = null;
      if (other.w === w) {
        card.classList.add('correct');
        other.card.classList.add('correct');
        $('mTitle').textContent = `Find the pairs: ${++found} / 8`;
        if (found === 8) $('mMessage').textContent = '🏆 Great job!';
      } else {
        locked = true;
        pairWait = setTimeout(() => {
          card.classList.remove('flip');
          other.card.classList.remove('flip');
          locked = false;
        }, 1000);
      }
    };
    $('mBoard').appendChild(card);
  });
}
$('newGame').onclick = pairsMode;

// ---------- PAGES ----------
function showPage() {
  const ids = ['home', 'vocabulary', 'quiz', 'magic'];
  const id = ids.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'home';
  document.querySelectorAll('.page').forEach(p => p.classList.toggle('hidden', p.id !== id));
  document.querySelectorAll('nav a').forEach(a => a.classList.toggle('active', a.hash === '#' + id));
  scrollTo(0, 0);
}
addEventListener('hashchange', showPage);
showPage();
viewer($('objects'), MAGIC, 'objects');
quizQuestion();
pairsMode();

// ---------- SILAHOI BORONWOR VA SILAI DAST ----------
const canvas = $('sky');
const ctx = canvas.getContext('2d');

function resize() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
}
addEventListener('resize', resize);
resize();

const dots = Array.from({ length: 160 }, () => ({
  x: Math.random(), y: Math.random(),
  r: 2 + Math.random() * 4,
  speed: .0006 + Math.random() * .0012,
  p: Math.random() * 6.28,
  color: Math.random() < .7 ? '#f3dca6' : '#e8ecf8'
}));

const falling = Array.from({ length: 30 }, () => ({
  x: Math.random() * innerWidth,
  y: Math.random() * innerHeight,
  size: 14 + Math.random() * 16,
  speed: .4 + Math.random() * 1.1,
  angle: Math.random() * 6.28,
  spin: (Math.random() - .5) * .02
}));

let sparks = [];
let pointer = null;

function star(x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4;
    const d = i % 2 ? r / 3 : r;
    ctx.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d);
  }
  ctx.fill();
}

// Silai jodugari: chubcha + sitora dar nug
function wand(x, y, size, angle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#a8703d';
  ctx.lineWidth = size / 8;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, size); ctx.stroke();
  ctx.strokeStyle = '#4a2a14';
  ctx.lineWidth = size / 5;
  ctx.beginPath(); ctx.moveTo(0, size * .7); ctx.lineTo(0, size); ctx.stroke();
  star(0, 0, size / 4, '#ffe680');
  ctx.restore();
}

function move(e) {
  pointer = { x: e.clientX, y: e.clientY };
  for (let i = 0; i < 3; i++) {
    sparks.push({
      x: pointer.x, y: pointer.y,
      vx: (Math.random() - .5) * 3, vy: (Math.random() - .5) * 3,
      life: 1
    });
  }
}
addEventListener('pointermove', move);
addEventListener('pointerdown', move);
addEventListener('touchmove', e => move(e.touches[0]), { passive: true });
addEventListener('touchend', () => pointer = null);

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  dots.forEach(d => {
    d.y = (d.y + d.speed) % 1;
    ctx.globalAlpha = .4 + .5 * Math.abs(Math.sin(Date.now() / 700 + d.p));
    star(d.x * canvas.width, d.y * canvas.height, d.r, d.color);
  });

  ctx.globalAlpha = .55;
  falling.forEach(f => {
    f.y += f.speed;
    f.angle += f.spin;
    if (f.y > canvas.height + 40) { f.y = -40; f.x = Math.random() * canvas.width; }
    wand(f.x, f.y, f.size, f.angle);
  });

  sparks = sparks.filter(s => s.life > 0);
  sparks.forEach(s => {
    s.x += s.vx;
    s.y += s.vy;
    ctx.globalAlpha = Math.max(0, s.life);
    star(s.x, s.y, 6 * s.life, '#fff2a8');
    s.life -= .03;
  });

  ctx.globalAlpha = 1;
  // nugi sila daqiqan dar joi dast
  if (pointer) wand(pointer.x, pointer.y, 55, -Math.PI / 4);

  requestAnimationFrame(animate);
}
animate();