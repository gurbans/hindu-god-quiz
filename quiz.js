const GODS = {
  indra: {
    name: "Indra",
    description: "You are bold and brave, just like Indra, the king of the gods! Indra rides a white elephant and brings rain with his thunderbolt. You love adventure, standing up for friends, and being a natural leader — but sometimes you can be a little too proud or act before you think.",
    funFact: "Indra's favorite animal is Airavata, a magical white elephant with many trunks who can fly through the clouds!",
    image: "images/indra.png"
  },
  varun: {
    name: "Varun",
    description: "You are fair and calm, like Varun, the god of oceans and rivers. Varun watches over water and makes sure everyone follows the rules. You care about doing the right thing and keeping peace — but sometimes you can be a little too strict.",
    funFact: "Varun rides a crocodile named Makara and holds a special noose that reminds people to be honest!",
    image: "images/varun.png"
  },
  krishna: {
    name: "Krishna",
    description: "You are playful, kind, and full of joy — just like Krishna! Krishna loves music, dancing, and making friends smile. You are clever, caring, and always ready for fun — but sometimes your mischief gets you into trouble.",
    funFact: "Krishna was very tricky, and he used to throw rocks at bypassers to steal their butter! Then he would share the butter with his friends.",
    image: "images/krishna.png"
  },
  durga: {
    name: "Durga",
    description: "You are strong and protective, like Goddess Durga! Durga rides a tiger and protects good people from trouble. You stand up for what is right and never give up when helping others — but sometimes you can come on a little too strong.",
    funFact: "Durga has eight or ten arms, and each one holds a special weapon to fight against mean forces!",
    image: "images/durga.png"
  },
  kali: {
    name: "Kali",
    description: "You are fierce and fearless, like Goddess Kali! Kali protects people by chasing away bad things. You have big energy, a brave heart, and you always defend the people you love — but sometimes your anger is hard to calm down.",
    funFact: "Kali's name means 'time' — she reminds us that change helps us grow and become stronger!",
    image: "images/kali.png"
  },
  shani: {
    name: "Shani",
    description: "You are patient and hardworking, like Shani, the god of Saturn. Shani teaches us that good things come when we try our best and learn from our mistakes. You are steady, thoughtful, and wise — but sometimes you are slow to forgive.",
    funFact: "Shani rides a crow and is known for giving people important lessons that help them become better!",
    image: "images/shani.png"
  },
  yama: {
    name: "Yama",
    description: "You are honest and fair, like Yama, the god of justice and the god of the dead. Yama lives in the underworld, keeps track of good and bad deeds, and treats everyone equally. You believe in telling the truth and playing by the rules — but sometimes you can seem a little too serious.",
    funFact: "Yama rides a buffalo and carries a special stick — but he is also kind and gives people chances to do better!",
    image: "images/yama.png"
  },
  kuber: {
    name: "Kuber",
    description: "You are generous and love sharing, like Kuber, the god of wealth and treasures. Kuber takes care of riches but also teaches that sharing makes everyone happy. You enjoy giving and making others feel special — but sometimes you get a little too attached to your things.",
    funFact: "Kuber lives in a golden city called Alaka in the Himalayas and is the keeper of all the gods' treasure!",
    image: "images/kuber.png"
  },
  ganesh: {
    name: "Ganesh",
    description: "You are clever and cheerful, just like Ganesh, the elephant-headed god! Ganesh removes obstacles and helps people start new things. You are smart, friendly, and great at solving tricky problems — but sometimes you think too long before you act.",
    funFact: "Ganesh's favorite sweet is modak — a yummy dumpling — and he loves when people begin new adventures with a prayer to him!",
    image: "images/ganesh.png"
  },
  surya: {
    name: "Surya",
    description: "You are bright and energetic, like Surya, the sun god! Surya brings light and warmth to the world every day. You are optimistic, active, and love being outdoors in the sunshine — but sometimes you burn out because you go too hard.",
    funFact: "Surya rides a chariot pulled by seven horses, and each horse represents a color of the rainbow!",
    image: "images/surya.png"
  },
  agni: {
    name: "Agni",
    description: "You are warm and full of energy, like Agni, the god of fire! Agni carries messages between people and the gods through sacred flames. You are passionate, helpful, and love bringing people together — but sometimes your temper flares up quickly.",
    funFact: "Agni has two faces so he can watch over both the home fire and the fire on the altar — and he rides a shining ram!",
    image: "images/agni.png"
  },
  vishnu: {
    name: "Vishnu",
    description: "You are calm and caring, like Vishnu, the protector of the universe. Vishnu keeps the world safe and peaceful. You are gentle, thoughtful, and always look out for others — but sometimes you wait too long before taking action.",
    funFact: "Vishnu rests on a giant serpent named Shesha in the ocean and wakes up to protect the world whenever it needs help!",
    image: "images/vishnu.png"
  },
  brahma: {
    name: "Brahma",
    description: "You are creative and curious, like Brahma, the creator god! Brahma dreamed up the whole universe and loves new ideas. You enjoy imagining, inventing, and learning how things work — but sometimes you get so excited about new ideas that you never finish the old ones.",
    funFact: "Brahma has four heads so he can see in all directions — and he holds a book, a water pot, a spoon, and prayer beads!",
    image: "images/brahma.png"
  },
  shiva: {
    name: "Shiva",
    description: "You are peaceful and deep, like Shiva, the great god of transformation. Shiva loves meditation, dancing, and nature. You enjoy quiet time, thinking big thoughts, and finding your own special way — but you can also be very destructive when you get angry.",
    funFact: "Shiva's dance called the Tandava creates and destroys stars — and he has a cool third eye on his forehead!",
    image: "images/shiva.png"
  },
  parvati: {
    name: "Parvati",
    description: "You are loving and strong, like Goddess Parvati! Parvati is a kind mother figure who also has great inner strength. You care deeply for family and friends and never stop trying — but sometimes you worry too much about the people you love.",
    funFact: "Parvati did years of meditation on a mountain to show how much devotion and patience matter!",
    image: "images/parvati.png"
  },
  lakshmi: {
    name: "Lakshmi",
    description: "You are graceful and kind, like Goddess Lakshmi! Lakshmi brings good fortune, beauty, and happiness. You spread joy wherever you go and make people feel welcome and loved — but sometimes you care a little too much about comfort and nice things.",
    funFact: "Lakshmi sits on a lotus flower and has four hands — two give blessings and two hold lotus flowers of purity!",
    image: "images/lakshmi.png"
  },
  bhumi: {
    name: "Bhumi",
    description: "You are grounded and nurturing, like Bhumi, the earth goddess! Bhumi is Mother Earth who gives us food, plants, and a place to live. You love nature, animals, and taking care of our planet — but sometimes you take on too much and get worn out.",
    funFact: "Bhumi is sometimes shown as a cow, because cows give us so many gifts from the earth like milk!",
    image: "images/bhumi.png"
  },
  vishwakarma: {
    name: "Vishwakarma",
    description: "You are a master builder and maker, like Vishwakarma, the divine architect! Vishwakarma crafted palaces, weapons, and flying chariots for the gods. You love creating things with your hands — but sometimes you are too hard on yourself when things are not perfect.",
    funFact: "Vishwakarma built the city of Lanka, the palace of Indra, and even the weapons used by many gods!",
    image: "images/vishwakarma.png"
  },
  hanuman: {
    name: "Hanuman",
    description: "You are loyal and super strong, like Hanuman, the mighty monkey god! Hanuman is devoted, brave, and always helps his friends. You never give up and would do anything for the people you love — but sometimes you forget to take care of yourself.",
    funFact: "Hanuman once flew across the ocean carrying an entire mountain to bring healing herbs to his friend!",
    image: "images/hanuman.png"
  },
  vayu: {
    name: "Vayu",
    description: "You are free-spirited and fast, like Vayu, the wind god! Vayu moves everywhere and brings fresh air to the world. You love running, exploring, and feeling the breeze on a big adventure — but sometimes you get restless and find it hard to sit still.",
    funFact: "Vayu is the father of Hanuman — his powerful breath gave Hanuman amazing strength!",
    image: "images/vayu.png"
  },
  chandra: {
    name: "Chandra",
    description: "You are gentle and dreamy, like Chandra, the moon god! Chandra glows softly in the night sky and brings calm feelings. You are thoughtful, artistic, and love peaceful evenings — but sometimes your moods change like the phases of the moon.",
    funFact: "Chandra rides a chariot pulled by antelope and wears a crescent moon on his head like a crown!",
    image: "images/chandra.png"
  },
  saraswati: {
    name: "Saraswati",
    description: "You are smart and creative, like Goddess Saraswati! Saraswati is the goddess of knowledge, music, and art. You love reading, singing, drawing, and learning new things every day — but sometimes you get so focused on learning that you forget to just have fun.",
    funFact: "Saraswati rides a white swan and plays the veena, a beautiful string instrument, while sitting on a lotus!",
    image: "images/saraswati.png"
  },
  raam: {
    name: "Raam",
    description: "You are noble and kind, like Prince Raam! Raam always did the right thing, even when it was hard. You are honest, respectful, and a wonderful friend who leads by example — but sometimes you are too hard on yourself and put duty before your own happiness.",
    funFact: "Raam broke a powerful bow at Princess Sita's swayamvar to win her hand — it was so strong that no one else could even lift it!",
    image: "images/raam.png"
  }
};

const ALL_GODS = Object.keys(GODS).sort((a, b) =>
  GODS[a].name.localeCompare(GODS[b].name)
);

const QUESTIONS = [
  {
    text: "What's your favorite time of day?",
    options: [
      { text: "☀️ Bright morning sunshine", god: "surya" },
      { text: "🌙 Calm moonlit night", god: "chandra" },
      { text: "⛈️ Exciting stormy weather", god: "indra" },
      { text: "🌅 Peaceful evening glow", god: "vishnu" }
    ]
  },
  {
    text: "Which activity sounds the most fun?",
    options: [
      { text: "🐘 Solving puzzles and tricky problems", god: "ganesh" },
      { text: "📚 Reading, writing, or learning", god: "saraswati" },
      { text: "♟️ Playing games with friends", god: "krishna" },
      { text: "🤝 Helping someone who needs it", god: "raam" }
    ]
  },
  {
    text: "If you could have one superpower, what would it be?",
    options: [
      { text: "💪 Super strength", god: "hanuman" },
      { text: "🌊 Control over water", god: "varun" },
      { text: "🔥 Control fire and heat", god: "agni" },
      { text: "🛡️ Protect others from harm", god: "vishnu" }
    ]
  },
  {
    text: "Your friends would describe you as...",
    options: [
      { text: "💛 Loving and devoted", god: "parvati" },
      { text: "🌸 Spreading joy and kindness", god: "lakshmi" },
      { text: "⚖️ Always fair and honest", god: "yama" },
      { text: "💰 Generous and giving", god: "kuber" }
    ]
  },
  {
    text: "What would you do on a totally free day?",
    options: [
      { text: "🧘 Quiet time to think and relax", god: "shiva" },
      { text: "🌿 Explore nature outdoors", god: "bhumi" },
      { text: "🎯 Practice until you get it perfect", god: "shani" },
      { text: "🛡️ Train and stay strong", god: "durga" }
    ]
  },
  {
    text: "Pick the word that fits you best:",
    options: [
      { text: "🔨 Creative builder", god: "vishwakarma" },
      { text: "💨 Free-spirited explorer", god: "vayu" },
      { text: "🔥 Fierce and fearless", god: "durga" },
      { text: "🌙 Gentle and dreamy", god: "chandra" }
    ]
  },
  {
    text: "What matters most to you?",
    options: [
      { text: "⚖️ Doing the right thing", god: "yama" },
      { text: "🧠 Being clever and wise", god: "brahma" },
      { text: "👑 Being a good leader", god: "raam" },
      { text: "🎵 Learning and creating", god: "saraswati" }
    ]
  },
  {
    text: "How do you handle a tough problem?",
    options: [
      { text: "🛡️ Face it bravely head-on", god: "kali" },
      { text: "💡 Find a clever solution", god: "ganesh" },
      { text: "🧘 Stay calm and patient", god: "shani" },
      { text: "🤝 Rally your friends or family and face it together", god: "hanuman" }
    ]
  },
  {
    text: "What kind of leader are you?",
    options: [
      { text: "⚡ Bold and adventurous", god: "indra" },
      { text: "👑 Loyal and noble", god: "raam" },
      { text: "⚖️ Fair with rules and order", god: "varun" },
      { text: "😊 Warm, welcoming, and funny", god: "krishna" }
    ]
  },
  {
    text: "What gives you the most energy?",
    options: [
      { text: "🔥 Passion and excitement", god: "agni" },
      { text: "☀️ Sunshine and being active", god: "surya" },
      { text: "💭 Big new ideas", god: "brahma" },
      { text: "🕊️ Peace and quiet", god: "shiva" }
    ]
  },
  {
    text: "What would you most love to protect?",
    options: [
      { text: "🌾 Food, water, and resources", god: "kuber" },
      { text: "🌍 Nature and the earth", god: "bhumi" },
      { text: "👨‍👩‍👧 Your family and friends", god: "parvati" },
      { text: "📖 Knowledge and wisdom", god: "saraswati" }
    ]
  },
  {
    text: "What makes you the happiest?",
    options: [
      { text: "⚖️ Truth and justice", god: "yama" },
      { text: "💪 Standing up for others", god: "kali" },
      { text: "🏃 Running and exploring", god: "vayu" },
      { text: "🔨 Making something with your hands", god: "vishwakarma" }
    ]
  }
];

const STATS_KEY = "hindu-god-quiz-stats";
const STATS_DISPLAY_ID = "hindu-god-quiz-stats-display-ekas-v1";
const STATS_PASSWORD = "krishna108";

const DISPLAY_STATS = {
  brahma: 1,
  durga: 1,
  krishna: 1,
  vishwakarma: 2,
  vishnu: 2,
  vayu: 2,
  yama: 1,
  surya: 2,
  ganesh: 1,
  shiva: 1,
  hanuman: 1
};

let currentQuestion = 0;
let scores = {};
let answers = [];
let lastResultGod = null;
let resultAdded = false;

const hero = document.getElementById("hero");
const quizSection = document.getElementById("quiz-section");
const resultSection = document.getElementById("result-section");
const startBtn = document.getElementById("start-btn");
const retryBtn = document.getElementById("retry-btn");
const statsBtn = document.getElementById("stats-btn");
const addResultBtn = document.getElementById("add-result-btn");
const addResultMessage = document.getElementById("add-result-message");
const passwordModal = document.getElementById("password-modal");
const passwordInput = document.getElementById("password-input");
const passwordError = document.getElementById("password-error");
const passwordCancelBtn = document.getElementById("password-cancel-btn");
const passwordSubmitBtn = document.getElementById("password-submit-btn");
const statsSection = document.getElementById("stats-section");
const statsList = document.getElementById("stats-list");
const statsTotal = document.getElementById("stats-total");
const statsRetryBtn = document.getElementById("stats-retry-btn");
const statsHomeBtn = document.getElementById("stats-home-btn");
const backBtn = document.getElementById("back-btn");
const nextBtn = document.getElementById("next-btn");
const questionText = document.getElementById("question-text");
const questionCount = document.getElementById("question-count");
const optionsContainer = document.getElementById("options");
const progressFill = document.getElementById("progress-fill");
const godName = document.getElementById("god-name");
const godImage = document.getElementById("god-image");
const godDescription = document.getElementById("god-description");
const funFact = document.getElementById("fun-fact");
const creditsText = document.getElementById("credits-text");

function resetScores() {
  scores = {};
  Object.keys(GODS).forEach((key) => {
    scores[key] = 0;
  });
}

function resetAnswers() {
  answers = new Array(QUESTIONS.length).fill(null);
}

function calculateScores() {
  resetScores();
  answers.forEach((optionIndex, questionIndex) => {
    if (optionIndex === null) return;
    const god = QUESTIONS[questionIndex].options[optionIndex].god;
    scores[god] += 1;
  });
}

function updateNavButtons() {
  backBtn.disabled = currentQuestion === 0;
  const hasSelection = answers[currentQuestion] !== null;
  nextBtn.disabled = !hasSelection;
  nextBtn.textContent =
    currentQuestion === QUESTIONS.length - 1 ? "See Results ✨" : "Next →";
}

function resetAddResultUI() {
  resultAdded = false;
  addResultBtn.disabled = false;
  addResultBtn.textContent = "Add Your Results ➕";
  addResultMessage.classList.add("hidden");
  addResultMessage.classList.remove("success", "error");
  addResultMessage.textContent = "";
  closePasswordModal();
}

function openPasswordModal() {
  passwordInput.value = "";
  passwordError.classList.add("hidden");
  passwordModal.classList.remove("hidden");
  passwordInput.focus();
}

function closePasswordModal() {
  passwordModal.classList.add("hidden");
  passwordInput.value = "";
  passwordError.classList.add("hidden");
}

function submitPassword() {
  if (passwordInput.value === STATS_PASSWORD) {
    if (!resultAdded && lastResultGod) {
      recordResult(lastResultGod);
      resultAdded = true;
      addResultBtn.disabled = true;
      addResultBtn.textContent = "Result Added ✅";
      addResultMessage.textContent = "Your result was added to the stats page!";
      addResultMessage.classList.remove("hidden", "error");
      addResultMessage.classList.add("success");
    }
    closePasswordModal();
    return;
  }

  passwordError.classList.remove("hidden");
  passwordInput.focus();
  passwordInput.select();
}

function startQuiz() {
  currentQuestion = 0;
  resetAnswers();
  resetScores();
  lastResultGod = null;
  resetAddResultUI();
  hero.classList.add("hidden");
  resultSection.classList.add("hidden");
  statsSection.classList.add("hidden");
  quizSection.classList.remove("hidden");
  showQuestion();
}

function goHome() {
  hero.classList.remove("hidden");
  resultSection.classList.add("hidden");
  statsSection.classList.add("hidden");
  quizSection.classList.add("hidden");
}

function loadStats() {
  try {
    const saved = localStorage.getItem(STATS_KEY);
    if (!saved) return {};
    const parsed = JSON.parse(saved);
    return typeof parsed === "object" && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

function saveStats(counts) {
  localStorage.setItem(STATS_KEY, JSON.stringify(counts));
}

function seedDisplayStats() {
  if (localStorage.getItem(STATS_DISPLAY_ID)) return;
  saveStats({ ...DISPLAY_STATS });
  localStorage.setItem(STATS_DISPLAY_ID, "1");
}

function recordResult(godKey) {
  const counts = loadStats();
  counts[godKey] = (counts[godKey] || 0) + 1;
  saveStats(counts);
}

function showStats() {
  resultSection.classList.add("hidden");
  statsSection.classList.remove("hidden");

  const counts = loadStats();
  const entries = ALL_GODS.map((godKey) => ({
    key: godKey,
    name: GODS[godKey].name,
    count: counts[godKey] || 0
  }));

  const total = entries.reduce((sum, entry) => sum + entry.count, 0);
  entries.sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

  statsTotal.textContent =
    total === 0
      ? `Showing all ${ALL_GODS.length} gods — no quiz results yet`
      : total === 1
        ? `Showing all ${ALL_GODS.length} gods — based on 1 quiz result`
        : `Showing all ${ALL_GODS.length} gods — based on ${total} quiz results`;

  statsList.innerHTML = "";
  entries.forEach((entry) => {
    const percent = total === 0 ? 0 : Math.round((entry.count / total) * 100);
    const row = document.createElement("div");
    row.className = "stat-row";
    row.innerHTML = `
      <span class="stat-name">${entry.name}</span>
      <span class="stat-percent">${percent}%</span>
      <div class="stat-bar-wrap">
        <div class="stat-bar" style="width: ${percent}%"></div>
      </div>
    `;
    statsList.appendChild(row);
  });
}

function showQuestion() {
  const q = QUESTIONS[currentQuestion];
  questionCount.textContent = `Question ${currentQuestion + 1} of ${QUESTIONS.length}`;
  questionText.textContent = q.text;
  progressFill.style.width = `${((currentQuestion + 1) / QUESTIONS.length) * 100}%`;

  optionsContainer.innerHTML = "";
  q.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    if (answers[currentQuestion] === index) {
      btn.classList.add("selected");
    }
    btn.textContent = option.text;
    btn.addEventListener("click", () => selectOption(index));
    optionsContainer.appendChild(btn);
  });

  updateNavButtons();
}

function selectOption(index) {
  answers[currentQuestion] = index;
  optionsContainer.querySelectorAll(".option-btn").forEach((btn, i) => {
    btn.classList.toggle("selected", i === index);
  });
  updateNavButtons();
}

function goBack() {
  if (currentQuestion > 0) {
    currentQuestion -= 1;
    showQuestion();
  }
}

function goNext() {
  if (answers[currentQuestion] === null) return;

  if (currentQuestion < QUESTIONS.length - 1) {
    currentQuestion += 1;
    showQuestion();
  } else {
    calculateScores();
    showResult();
  }
}

function getWinner() {
  let topScore = -1;
  let winners = [];

  Object.entries(scores).forEach(([god, score]) => {
    if (score > topScore) {
      topScore = score;
      winners = [god];
    } else if (score === topScore) {
      winners.push(god);
    }
  });

  if (winners.length === 1) {
    return winners[0];
  }

  // Tiebreaker: prefer the tied god from your most recent answer
  for (let i = answers.length - 1; i >= 0; i--) {
    if (answers[i] === null) continue;
    const god = QUESTIONS[i].options[answers[i]].god;
    if (winners.includes(god)) {
      return god;
    }
  }

  winners.sort();
  return winners[0];
}

function showResult() {
  quizSection.classList.add("hidden");
  resultSection.classList.remove("hidden");

  const winner = getWinner();
  const god = GODS[winner];

  lastResultGod = winner;
  resetAddResultUI();

  godName.textContent = god.name;
  godImage.src = god.image;
  godImage.alt = `Picture of ${god.name}`;
  godDescription.textContent = god.description;
  funFact.textContent = god.funFact;
  if (creditsText) {
    creditsText.textContent = "Made by Ekas Singh with help from Anay Gedia";
  }
}

startBtn.addEventListener("click", startQuiz);
retryBtn.addEventListener("click", startQuiz);
statsBtn.addEventListener("click", showStats);
addResultBtn.addEventListener("click", () => {
  if (resultAdded) return;
  openPasswordModal();
});
passwordCancelBtn.addEventListener("click", closePasswordModal);
passwordSubmitBtn.addEventListener("click", submitPassword);
passwordInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    submitPassword();
  }
});
passwordModal.addEventListener("click", (event) => {
  if (event.target === passwordModal) {
    closePasswordModal();
  }
});
statsRetryBtn.addEventListener("click", startQuiz);
statsHomeBtn.addEventListener("click", goHome);
backBtn.addEventListener("click", goBack);
nextBtn.addEventListener("click", goNext);

seedDisplayStats();
