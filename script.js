// DOM Elements
const board = document.getElementById("game-board");
const startBtn = document.getElementById("start-btn");
const newBtn = document.getElementById("new-btn");
const difficultySelect = document.getElementById("difficulty");
const timerEl = document.getElementById("timer");
const movesEl = document.getElementById("moves");
const winModal = document.getElementById("win-modal");
const playAgainBtn = document.getElementById("play-again");
const exitGameBtn = document.getElementById("exit-game");

// Sound Effects
const flipSound = document.getElementById("flip-sound");
const matchSound = document.getElementById("match-sound");
const winSound = document.getElementById("win-sound");

// Emoji List
const emojis = ["🍎","🍊","🍉","🍇","🍓","🍒","🥝","🍍",
                "🍔","🍕","🍩","🍪","🍫","🍿","🍭","🧁",
                "⚽","🏀","🏈","🎾","🏐","🎯","🎲","🎮",
                "🐶","🐱","🐭","🐰","🐻","🐼","🐸","🐤",
                "🚗","🚲","✈️","🚀"];

// Variables
let firstCard = null;
let secondCard = null;
let moves = 0;
let matches = 0;
let timer = 0;
let timerInterval = null;
let gridSize = 4;
let gameStarted = false;

// Shuffle
function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

// Create Board
function createBoard() {
  board.innerHTML = "";
  matches = 0;
  moves = 0;
  timer = 0;
  timerEl.textContent = timer;
  movesEl.textContent = moves;
  clearInterval(timerInterval);
  gameStarted = false;

  const totalCards = gridSize * gridSize;
  const selectedEmojis = emojis.slice(0, totalCards / 2);
  const cardPairs = shuffle([...selectedEmojis, ...selectedEmojis]);

  board.style.gridTemplateColumns = `repeat(${gridSize}, 1fr)`;

  cardPairs.forEach(emoji => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <div class="card-front">❓</div>
      <div class="card-back">${emoji}</div>
    `;
    board.appendChild(card);

    card.addEventListener("click", () => flipCard(card));
  });
}

// Start Timer
function startGame() {
  if (!gameStarted) {
    timerInterval = setInterval(() => {
      timer++;
      timerEl.textContent = timer;
    }, 1000);
    gameStarted = true;
  }
}

// Flip Card
function flipCard(card) {
  if (!gameStarted) startGame();
  if (card.classList.contains("flipped") || secondCard) return;

  flipSound.currentTime = 0;
  flipSound.play();

  card.classList.add("flipped");

  if (!firstCard) {
    firstCard = card;
  } else {
    secondCard = card;
    moves++;
    movesEl.textContent = moves;
    checkMatch();
  }
}

// Check Match
function checkMatch() {
  const emoji1 = firstCard.querySelector(".card-back").textContent;
  const emoji2 = secondCard.querySelector(".card-back").textContent;

  if (emoji1 === emoji2) {
    matchSound.play();
    firstCard.classList.add("matched");
    secondCard.classList.add("matched");
    matches++;
    resetTurn();

    if (matches === (gridSize * gridSize) / 2) endGame();
  } else {
    setTimeout(() => {
      firstCard.classList.remove("flipped");
      secondCard.classList.remove("flipped");
      resetTurn();
    }, 800);
  }
}

// Reset Turn
function resetTurn() {
  firstCard = null;
  secondCard = null;
}

// End Game
function endGame() {
  clearInterval(timerInterval);
  winSound.play();
  winModal.style.display = "flex";
}

// New Game
function newGame() {
  gridSize = parseInt(difficultySelect.value);
  winModal.style.display = "none";
  createBoard();
}


// EVENT LISTENERS

startBtn.addEventListener("click", createBoard);
newBtn.addEventListener("click", newGame);
playAgainBtn.addEventListener("click", newGame);
exitGameBtn.addEventListener("click", () => {
  winModal.style.display = "none";
  board.innerHTML = "";
  clearInterval(timerInterval);
  timerEl.textContent = 0;
  movesEl.textContent = 0;
});

//  INITIAL SETUP
createBoard();
