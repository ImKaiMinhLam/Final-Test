const board = document.getElementById("board");
const startBtn = document.getElementById("startBtn");
const timerDisplay = document.getElementById("timer");
const historyTable = document.getElementById("history");

let tiles = [];
let interval;
let seconds = 0;
let moveCount = 0;

/* =========================
COLOR MAP
========================= */
const colorMap = {
1: ["bg-green-100", "text-green-500"],
2: ["bg-red-100", "text-red-500"],
3: ["bg-blue-100", "text-blue-500"],
4: ["bg-purple-100", "text-purple-500"],
5: ["bg-yellow-100", "text-yellow-500"],
6: ["bg-pink-100", "text-pink-500"],
7: ["bg-indigo-100", "text-indigo-500"],
8: ["bg-gray-200", "text-gray-500"],
9: ["bg-emerald-100", "text-emerald-500"],
10: ["bg-amber-100", "text-amber-500"],
11: ["bg-lime-100", "text-lime-500"]
};

/* =========================
INIT GAME
========================= */
function initGame() {
tiles = [...Array(12).keys()]; // 0-11
shuffle();
renderBoard();
resetTimer();
}

/* =========================
SHUFFLE
========================= */
function shuffle() {
for (let i = tiles.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
}
}

/* =========================
RENDER
========================= */
function renderBoard() {
board.innerHTML = "";

tiles.forEach(value => {
    const div = document.createElement("div");

    div.className =
    "w-28 h-28 flex items-center justify-center text-2xl font-bold rounded-xl transition";

    if (value === 0) {
    div.classList.add("bg-black");
    } else {
    div.classList.add(...colorMap[value]);
    div.textContent = value;
    }

    board.appendChild(div);
});
}

/* =========================
MOVE LOGIC
========================= */
function move(direction) {
const emptyIndex = tiles.indexOf(0);
const row = Math.floor(emptyIndex / 4);
const col = emptyIndex % 4;

let targetIndex;

if (direction === "up" && row < 2) targetIndex = emptyIndex + 4;
if (direction === "down" && row > 0) targetIndex = emptyIndex - 4;
if (direction === "left" && col < 3) targetIndex = emptyIndex + 1;
if (direction === "right" && col > 0) targetIndex = emptyIndex - 1;

if (targetIndex !== undefined) {
    [tiles[emptyIndex], tiles[targetIndex]] =
    [tiles[targetIndex], tiles[emptyIndex]];

    moveCount++;
    renderBoard();
    checkWin();
}
}

/* =========================
KEYBOARD CONTROL
========================= */
document.addEventListener("keydown", e => {
if (e.key === "w") move("up");
if (e.key === "s") move("down");
if (e.key === "a") move("left");
if (e.key === "d") move("right");
});

/* =========================
TIMER
========================= */
function startTimer() {
interval = setInterval(() => {
    seconds++;
    const min = String(Math.floor(seconds / 60)).padStart(2, "0");
    const sec = String(seconds % 60).padStart(2, "0");
    timerDisplay.textContent = `${min}:${sec}`;
}, 1000);
}

function resetTimer() {
clearInterval(interval);
seconds = 0;
moveCount = 0;
timerDisplay.textContent = "00:00";
}

/* =========================
CHECK WIN
========================= */
function checkWin() {
for (let i = 1; i < 12; i++) {
    if (tiles[i - 1] !== i) return;
}

clearInterval(interval);
alert("🎉 Bạn đã thắng!");

addHistory();
}

/* =========================
HISTORY
========================= */
function addHistory() {
const row = document.createElement("tr");

row.innerHTML = `
    <td class="py-2">${historyTable.children.length + 1}</td>
    <td>${moveCount}</td>
    <td>${timerDisplay.textContent}</td>
`;

historyTable.appendChild(row);
}

/* =========================
START BUTTON
========================= */
startBtn.addEventListener("click", () => {
initGame();
startTimer();
});

/* INIT FIRST LOAD */
initGame();