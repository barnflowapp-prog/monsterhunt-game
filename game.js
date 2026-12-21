const monsters = [
  {
    id: "charmander",
    name: "Charmander",
    image: "assets/monsters/charmander.svg",
    fact: "Charmander is een vuur-dier. Het heeft een vlam op zijn staart.",
  },
  {
    id: "gengar",
    name: "Gengar",
    image: "assets/monsters/gengar.svg",
    fact: "Gengar is een schaduw-dier. Het kan door muren heen lopen.",
  },
  {
    id: "pikachu",
    name: "Pikachu",
    image: "assets/monsters/pikachu.svg",
    fact: "Pikachu is een elektrisch dier. Het kan elektriciteit opslaan in zijn wangen.",
  },
   {
    id: "bulbasaur",
    name: "Bulbasaur",
    image: "assets/monsters/bulbasaur.png",
    fact: "Bulbasaur is een plant-dier. Het heeft een zaad op zijn rug.",
  },
  {
    id: "butterfree",
    name: "Butterfree",
    image: "assets/monsters/butterfree.png",
    fact: "Butterfree is een vlinder-dier. Het heeft mooie vleugels en kan vliegen in de lucht.",
  },
  {
    id: "eevee",
    name: "Eevee",
    image: "assets/monsters/eevee.png",
    fact: "Eevee is een veelzijdig dier. Het kan evolueren tot verschillende vormen afhankelijk van de omstandigheden.",
  },
  {
    id: "squirtle",
    name: "Squirtle",
    image: "assets/monsters/squirtle.png",
    fact: "Squirtle is een water-dier. Het kan water spuiten uit zijn schelp.",
  },
  {
    id: "rattata",
    name: "Rattata",
    image: "assets/monsters/rattata.png",
    fact: "Rattata is een muizen-dier. Het heeft een lange staart en kan snel rennen.",
  },
  {
    id: "jigglypuff",
    name: "Jigglypuff",
    image: "assets/monsters/jigglypuff.png",
    fact: "Jigglypuff is een zachte, ronde dier. Het kan mensen in slaap zingen met zijn liedjes.",
  },
  {
    id: "mew",
    name: "Mew",
    image: "assets/monsters/mew.png",
    fact: "Mew is een zeldzaam dier. Het kan alle technieken leren.",
  },
    {
    id: "snorlax",
    name: "Snorlax",
    image: "assets/monsters/snorlax.png",
    fact: "Snorlax is een zware, ronde dier. Het eet veel en slaapt veel.",
  },
    {
    id: "cubone",
    name: "Cubone",
    image: "assets/monsters/cubone.png",
    fact: "Cubone is een been-dier. Het draagt altijd een schelp op zijn hoofd.",
  },
    {
    id: "seel",
    name: "Seel",
    image: "assets/monsters/seel.png",
    fact: "Seel is een ijs-dier. Het heeft een zachte, witte huid en kan in het ijs zwemmen.",
  },
    {
    id: "psyduck",
    name: "Psyduck",
    image: "assets/monsters/psyduck.png",
    fact: "Psyduck is een water-dier. Het heeft een pijnlijke hoofdpijn en kan telepathie gebruiken.",
  },
    {
    id: "ditto",
    name: "Ditto",
    image: "assets/monsters/ditto.png",
    fact: "Ditto is een zeldzaam dier. Het kan zich imiteren tot andere dieren.",
  },
    {
    id: "meowth",
    name: "Meowth",
    image: "assets/monsters/meowth.png",
    fact: "Meowth is een kat-dier. Het heeft scherpe klauwen en kan vechten met zijn tanden.",
  },
    {
    id: "diglett",
    name: "Diglett",
    image: "assets/monsters/diglett.png",
    fact: "Diglett is een grond-dier. Het woont in grotten en kan snel graven.",
  },
];

const storageKey = "monster-hunt-found-v1";
const image = document.querySelector("#monster-image");
const roundLabel = document.querySelector("#round-label");
const stageCaption = document.querySelector("#stage-caption");
const answerOptions = document.querySelector("#answer-options");
const feedback = document.querySelector("#feedback");
const nextButton = document.querySelector("#next-button");
const foundCount = document.querySelector("#found-count");
const totalCount = document.querySelector("#total-count");
const dexSubtitle = document.querySelector("#dex-subtitle");
const dexGrid = document.querySelector("#dex-grid");
const progressTrack = document.querySelector(".progress-track");
const progressFill = document.querySelector("#progress-fill");

let foundIds = loadFoundIds();
let activeMonster = null;
let round = 0;
let answering = false;

function loadFoundIds() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
    if (!Array.isArray(saved)) return [];
    return saved.filter((id) => monsters.some((monster) => monster.id === id));
  } catch (error) {
    showStorageNotice();
    return [];
  }
}

function saveFoundIds() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(foundIds));
  } catch (error) {
    showStorageNotice();
  }
}

function showStorageNotice() {
  const notice = document.querySelector("#storage-notice");
  if (notice) notice.hidden = false;
}

function renderDex() {
  dexGrid.replaceChildren();

  monsters.forEach((monster, index) => {
    const isFound = foundIds.includes(monster.id);
    const entry = document.createElement("div");
    entry.className = `dex-entry${isFound ? " found" : ""}`;

    const portrait = document.createElement("img");
    portrait.src = monster.image;
    portrait.alt = isFound ? monster.name : "Onbekend monstersilhouet";

    const name = document.createElement("span");
    name.className = "dex-entry-name";
    name.textContent = isFound ? monster.name : `Monster ${index + 1}`;

    entry.append(portrait, name);
    dexGrid.append(entry);
  });

  const count = foundIds.length;
  foundCount.textContent = String(count);
  totalCount.textContent = String(monsters.length);
  progressTrack.setAttribute("aria-valuemax", String(monsters.length));
  progressTrack.setAttribute("aria-valuenow", String(count));
  progressFill.style.width = `${(count / monsters.length) * 100}%`;
  dexSubtitle.textContent = count === monsters.length
    ? "Fantastisch! Je hebt ze allemaal ontdekt!"
    : `Nog ${monsters.length - count} ${monsters.length - count === 1 ? "monster" : "monsters"} te ontdekken!`;
}

function pickMonster() {
  const undiscovered = monsters.filter((monster) => !foundIds.includes(monster.id));
  const choices = undiscovered.length ? undiscovered : monsters;
  const previousId = activeMonster?.id;
  const available = choices.length > 1
    ? choices.filter((monster) => monster.id !== previousId)
    : choices;
  return available[Math.floor(Math.random() * available.length)];
}

function renderQuestion() {
  activeMonster = pickMonster();
  round += 1;
  answering = false;
  roundLabel.textContent = `RONDE ${round}`;
  image.src = activeMonster.image;
  image.alt = "Een donker silhouet van een verstopt monster";
  image.classList.add("silhouette");
  image.classList.remove("revealed");
  stageCaption.textContent = "Kijk goed naar de vorm...";
  feedback.hidden = true;
  feedback.className = "feedback";
  nextButton.hidden = true;
  answerOptions.replaceChildren();

  const distractors = monsters
    .filter((monster) => monster.id !== activeMonster.id)
    .sort(() => Math.random() - 0.5)
    .slice(0, 2);
  const choices = [...distractors, activeMonster].sort(() => Math.random() - 0.5);

  choices.forEach((monster) => {
    const button = document.createElement("button");
    button.className = "answer-button";
    button.type = "button";
    button.textContent = monster.name;
    button.addEventListener("click", () => checkAnswer(button, monster));
    answerOptions.append(button);
  });
}

function checkAnswer(selectedButton, selectedMonster) {
  if (answering) return;
  answering = true;

  const isCorrect = selectedMonster.id === activeMonster.id;
  answerOptions.querySelectorAll("button").forEach((button) => {
    button.disabled = true;
    if (button.textContent === activeMonster.name) button.classList.add("correct");
  });

  if (isCorrect) {
    if (!foundIds.includes(activeMonster.id)) {
      foundIds = [...foundIds, activeMonster.id];
      saveFoundIds();
      renderDex();
    }
    showFeedback("Goed geraden!", activeMonster.fact, false);
  } else {
    selectedButton.classList.add("incorrect");
    showFeedback(`Bijna! Dit is ${activeMonster.name}.`, activeMonster.fact, true);
  }

  image.classList.remove("silhouette");
  image.classList.add("revealed");
  image.alt = `Illustratie van ${activeMonster.name}`;
  stageCaption.textContent = activeMonster.name;
  nextButton.textContent = foundIds.length === monsters.length
    ? "Speel nog een keer "
    : "Volgende monster ";
  nextButton.hidden = false;
  nextButton.focus();
}

function showFeedback(title, fact, isWrong) {
  feedback.replaceChildren();
  feedback.classList.toggle("is-wrong", isWrong);
  const heading = document.createElement("strong");
  heading.textContent = title;
  const detail = document.createElement("span");
  detail.textContent = `Weetje: ${fact}`;
  feedback.append(heading, detail);
  feedback.hidden = false;
}

nextButton.addEventListener("click", renderQuestion);

document.querySelector("#brand-home").addEventListener("click", (event) => {
  event.preventDefault();
  renderQuestion();
});

renderDex();
renderQuestion();
