import AutomatonWithPathfinding from "./class/AutomatonWithPathfinding.js";
import AutomatonRenderer2D from "./class/AutomatonRenderer2D.js";
import WalkingCircle from "./class/WalkingCircle.js";
import Tweens from "./class/Tweens.js";

/* Canvas */
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
ctx.canvas.width = ctx.canvas.clientWidth;
ctx.canvas.height = ctx.canvas.clientHeight;

/* Terrain */
const cellSize = 20;
const terrain = new AutomatonWithPathfinding({
  rows: Math.floor(ctx.canvas.height / cellSize),
  cols: Math.floor(ctx.canvas.width / cellSize),
  birth: [6, 7, 8],
  survival: [3, 4, 5, 6, 7, 8],
});

const terrainRenderer = new AutomatonRenderer2D({
  automaton: terrain,
  ctx,
  cellSize,
  colorAlive: "#cfe3f7",   
  colorDead: "#0f2747",   
});

// terrain + case départ
function generateTerrain() {
  let startCell;
  do {
    terrain.randomize(0.55); // 55% cases libres
    terrain.evolve(8);
    startCell = terrain.getRandomWalkableCell();
  } while (!startCell);
  return startCell;
}

/* Cercle */
const tweens = new Tweens();
const startCell = generateTerrain();
const circle = new WalkingCircle({
  cell: startCell,
  position: terrainRenderer.cellToPosition(startCell),
  radius: cellSize * 0.35,
  color: "tomato",
  speed: 0.1, // px par ms
});
circle.startRainbow(tweens); // personnalisation

/* Destination */
let destination = false;   // objet row, col ou false tant qu'aucun clic
let unreachable = false;   // true si le cercle ne peut pas l'atteindre

function chooseDestination(cell) {
  if (circle.isMoving()) return;                         // pendant le trajet -> on ignore clic
  if (!terrain.isWalkable(cell.row, cell.col)) return;   // mur ou hors grille -> on ignore cilc
  destination = cell;
  terrain.flowFieldTo(cell.row, cell.col);
  unreachable = !circle.isAt(cell) // clic sur cas ou il y a deja cercle
    && terrain.getNextCell(circle.cell.row, circle.cell.col) === false;
  if (!unreachable) circle.followPath(terrain, terrainRenderer, tweens); // si atteignable on suit path
}

canvas.addEventListener("pointerdown", (event) => {
  chooseDestination(terrainRenderer.positionToCell(event.clientX, event.clientY));
});

/* Boucle */ // quoi faire
function tickUpdate(dt) { 
  tweens.update(dt);
}
//dessin
function render() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  terrainRenderer.draw();
  if (destination) {
    terrainRenderer.drawCellOutline(destination, unreachable ? "#e5484d" : "#1a9e6e");
  }
  circle.draw(ctx);
}

MainLoop // biblio qui appelle ces fonctions en boucle - quand le faire
  .setUpdate(tickUpdate) // avancer tweens écoulées -> bouger cercle 60x par sec (setsimulationtimestep par nécessaire car val par défaut convient)
  .setDraw(render)
  .start();

