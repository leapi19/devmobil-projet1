import Automaton from "./class/Automaton.js";

const canvas = document.querySelector('canvas');
const ctx = canvas.getContext("2d");

// taille écran
ctx.canvas.width = ctx.canvas.clientWidth;
ctx.canvas.height = ctx.canvas.clientHeight;

const sizepx = 20;
const cols = Math.floor(ctx.canvas.width / sizepx);
const rows = Math.floor(ctx.canvas.height / sizepx);

const automaton = new Automaton({ width: cols, height: rows, sizepx: sizepx });
automaton.randomize(0.1);

canvas.addEventListener('pointerdown', (event) => {
  const col = Math.floor(event.clientX / sizepx);
  const row = Math.floor(event.clientY / sizepx);
  automaton.toggle(row, col);
  automaton.draw(ctx); // voir le changement même en pause
});

//widget
const form = document.querySelector('#config');
const rulesInput = document.querySelector('#rules');
const speedInput = document.querySelector('#speed');
const speedValue = document.querySelector('#speedValue');
const probInput = document.querySelector('#prob');
const probValue = document.querySelector('#probValue');
const pauseButton = document.querySelector('#pause');
const resetButton = document.querySelector('#reset');

form.addEventListener('submit', (event) => event.preventDefault());

function parseRules(text) {
  const match = text.trim().toUpperCase().match(/^B([0-8]*)\/S([0-8]*)$/);
  if (!match) return null; // format invalide
  return {
    birth: new Set([...match[1]].map(Number)),
    survival: new Set([...match[2]].map(Number)),
  };
}

rulesInput.addEventListener('input', () => {
  const rules = parseRules(rulesInput.value);
  if (rules) {
    automaton.birth = rules.birth;
    automaton.survival = rules.survival;
    rulesInput.classList.remove('invalid');
  } else {
    rulesInput.classList.add('invalid');
  }
}); // aplliquer si valide

speedInput.addEventListener('input', () => {
  const gps = Number(speedInput.value);
  speedValue.textContent = gps;
  MainLoop.setSimulationTimestep(1000 / gps);
}); //vitesse

probInput.addEventListener('input', () => {
  probValue.textContent = probInput.value;
});// val choisie

pauseButton.addEventListener('click', () => {
  if (MainLoop.isRunning()) {
    MainLoop.stop();
    pauseButton.textContent = "Reprendre";
  } else {
    MainLoop.start();
    pauseButton.textContent = "Pause";
  }
});

resetButton.addEventListener('click', () => {
  automaton.randomize(Number(probInput.value));
  automaton.draw(ctx);
});

function tickUpdate() {
  automaton.nextGeneration();
}

function tickDraw() {
  automaton.draw(ctx);
}

canvas.addEventListener('pointerdown', (event) => {
  const col = Math.floor(event.clientX / sizepx); //col - horizontal
  const row = Math.floor(event.clientY / sizepx); // ligne - vertical
  automaton.toggle(row, col);
});

MainLoop.setSimulationTimestep(2000);   // 1 génération par seconde
MainLoop
  .setUpdate(tickUpdate)
  .setDraw(tickDraw)
  .start();