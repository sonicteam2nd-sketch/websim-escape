import { showScreen, hideScreen } from './screenManager.js';
import { playSound } from './soundManager.js';

export const gameConfig = {
  currentRoom: 1,
  correctDirection: null,
  transitioning: false,
  maxRooms: 100,
  difficulty: 'longer',
  lastDirection: null,
  currentGamemode: 'casual',
  timeLeft: 0,
  timerInterval: null,
  hasTotem: false,
  roomHasBarricades: false,
  barricadesRemoved: false,
  isTimeCrunch: false, // New flag for Time Crunch
  isBarricade: false, // New flag for Barricade
};

let playerElement;
let arrowElements;
let mobileControlElements;
let barricadeButtonElement;
let barricadeElements;
let roomCounterElement;
let timerDisplayElement;
let winScreenTextElement;
let roomElement;
let jumpScareElement;
let totemAnimationElement;

export function initializeGame(player, arrows, mobileControls, barricadeButton, winScreenText) {
  playerElement = player;
  arrowElements = arrows;
  mobileControlElements = mobileControls;
  barricadeButtonElement = barricadeButton;
  barricadeElements = document.querySelectorAll('.barricade');
  roomCounterElement = document.getElementById('roomCounter');
  timerDisplayElement = document.getElementById('timerDisplay');
  winScreenTextElement = winScreenText;
  roomElement = document.getElementById('room');
  jumpScareElement = document.getElementById('jumpScare');
  totemAnimationElement = document.getElementById('totemAnimation');
}

export function resetGame() {
  hideScreen('difficultySelectScreen');
  hideScreen('titleScreen');
  hideScreen('winScreen');
  hideScreen('jumpScare');
  hideScreen('totemAnimation');
  showScreen('room');
  
  mobileControlElements.style.display = 'grid'; // Ensure mobile controls are visible during game
  barricadeButtonElement.style.display = 'none';

  gameConfig.currentRoom = 1;
  gameConfig.lastDirection = null;
  gameConfig.barricadesRemoved = false;
  gameConfig.roomHasBarricades = false;
  gameConfig.isTimeCrunch = false;
  gameConfig.isBarricade = false;

  if (gameConfig.currentGamemode === 'timeCrunch' || gameConfig.currentGamemode === 'allAtOnce') {
    gameConfig.isTimeCrunch = true;
  }
  if (gameConfig.currentGamemode === 'barricade' || gameConfig.currentGamemode === 'allAtOnce') {
    gameConfig.isBarricade = true;
  }

  switch (gameConfig.difficulty) {
    case 'casual':
      gameConfig.maxRooms = 25;
      if (gameConfig.isTimeCrunch) gameConfig.timeLeft = 60;
      break;
    case 'long':
      gameConfig.maxRooms = 50;
      if (gameConfig.isTimeCrunch) gameConfig.timeLeft = 90;
      break;
    case 'longer':
      gameConfig.maxRooms = 100;
      if (gameConfig.isTimeCrunch) gameConfig.timeLeft = 120;
      break;
    case 'dragged':
      gameConfig.maxRooms = 200;
      if (gameConfig.isTimeCrunch) gameConfig.timeLeft = 180; // Adjusted time for more rooms
      break;
    default:
      gameConfig.maxRooms = 100;
      if (gameConfig.isTimeCrunch) gameConfig.timeLeft = 120;
  }

  if (gameConfig.isTimeCrunch) {
    timerDisplayElement.style.display = 'block';
    startTimer();
  } else {
    timerDisplayElement.style.display = 'none';
    stopTimer();
  }

  gameConfig.hasTotem = (gameConfig.currentGamemode === 'totem');

  generateRoom();
  updateRoomCounter();
}

export function setGamemode(gamemode) {
  gameConfig.currentGamemode = gamemode;
  // Visually indicate selected gamemode
  document.querySelectorAll('#customizationScreen button[data-gamemode]').forEach(btn => {
    btn.classList.remove('selected-gamemode');
  });
  document.querySelector(`#gamemode${gamemode.charAt(0).toUpperCase() + gamemode.slice(1)}Button`).classList.add('selected-gamemode');
}

function startTimer() {
  stopTimer();
  gameConfig.timerInterval = setInterval(() => {
    gameConfig.timeLeft--;
    timerDisplayElement.textContent = `Time: ${gameConfig.timeLeft}s`;
    if (gameConfig.timeLeft <= 0) {
      stopTimer();
      triggerJumpScare();
    }
  }, 1000);
}

function stopTimer() {
  if (gameConfig.timerInterval) {
    clearInterval(gameConfig.timerInterval);
    gameConfig.timerInterval = null;
  }
}

function generateRoom() {
  if (gameConfig.currentRoom > gameConfig.maxRooms) {
    showWinScreen();
    return;
  }

  arrowElements.forEach(arrow => {
    arrow.classList.remove('brightest');
    arrow.style.pointerEvents = 'auto';
  });
  barricadeElements.forEach(barricade => barricade.style.display = 'none');
  barricadeButtonElement.style.display = 'none';
  gameConfig.roomHasBarricades = false;
  gameConfig.barricadesRemoved = false;

  const directions = ['up', 'down', 'left', 'right'];
  let possibleDirections = [...directions];

  if (gameConfig.lastDirection) {
    switch (gameConfig.lastDirection) {
      case 'up': possibleDirections = possibleDirections.filter(dir => dir !== 'down'); break;
      case 'down': possibleDirections = possibleDirections.filter(dir => dir !== 'up'); break;
      case 'left': possibleDirections = possibleDirections.filter(dir => dir !== 'right'); break;
      case 'right': possibleDirections = possibleDirections.filter(dir => dir !== 'left'); break;
    }
  }
    
  if (possibleDirections.length === 0) {
      possibleDirections = directions;
  }
  
  gameConfig.correctDirection = possibleDirections[Math.floor(Math.random() * possibleDirections.length)];
  gameConfig.lastDirection = gameConfig.correctDirection;

  const correctArrow = document.querySelector(`.arrow[data-direction="${gameConfig.correctDirection}"]`);
  correctArrow.classList.add('brightest');

  if (gameConfig.isBarricade && Math.random() < 0.5) {
    gameConfig.roomHasBarricades = true;
    arrowElements.forEach(arrow => arrow.style.pointerEvents = 'none');
    mobileControlElements.querySelectorAll('button').forEach(btn => btn.style.pointerEvents = 'none');
    barricadeButtonElement.style.display = 'block';
    
    barricadeElements.forEach(barricade => {
      barricade.style.display = 'block';
    });
  } else {
    arrowElements.forEach(arrow => arrow.style.pointerEvents = 'auto');
    mobileControlElements.querySelectorAll('button').forEach(btn => btn.style.pointerEvents = 'auto');
  }
}

export function removeBarricades() {
  if (gameConfig.isBarricade && gameConfig.roomHasBarricades && !gameConfig.barricadesRemoved) {
    barricadeElements.forEach(barricade => barricade.style.display = 'none');
    barricadeButtonElement.style.display = 'none';
    arrowElements.forEach(arrow => arrow.style.pointerEvents = 'auto');
    mobileControlElements.querySelectorAll('button').forEach(btn => btn.style.pointerEvents = 'auto');
    gameConfig.barricadesRemoved = true;
  }
}

export function checkDirection(selectedDirection) {
  if (gameConfig.transitioning) return;
  if (gameConfig.isBarricade && gameConfig.roomHasBarricades && !gameConfig.barricadesRemoved) {
    return;
  }

  if (selectedDirection === gameConfig.correctDirection) {
    transitionToNextRoom();
  } else {
    if (gameConfig.currentGamemode === 'totem' && gameConfig.hasTotem) {
      gameConfig.hasTotem = false;
      stopTimer();
      showScreen('totemAnimation');
      playSound('blast');

      setTimeout(() => {
        hideScreen('totemAnimation');
        roomElement.classList.remove('fade-out');
        gameConfig.transitioning = false;
        if (gameConfig.isTimeCrunch) startTimer();
        generateRoom();
      }, 1500);
    } else {
      triggerJumpScare();
    }
  }
}

function transitionToNextRoom() {
  gameConfig.transitioning = true;
  roomElement.classList.add('fade-out');

  if (gameConfig.isTimeCrunch) {
    stopTimer();
  }

  setTimeout(() => {
    gameConfig.currentRoom++;
    updateRoomCounter();
    roomElement.classList.remove('fade-out');
    if (gameConfig.isTimeCrunch) {
      switch (gameConfig.difficulty) {
        case 'casual': gameConfig.timeLeft = 60; break;
        case 'long': gameConfig.timeLeft = 90; break;
        case 'longer': gameConfig.timeLeft = 120; break;
        case 'dragged': gameConfig.timeLeft = 180; break; // Added for new difficulty
        default: gameConfig.timeLeft = 120;
      }
      timerDisplayElement.textContent = `Time: ${gameConfig.timeLeft}s`;
      startTimer();
    }
    generateRoom();
    gameConfig.transitioning = false;
  }, 500);
}

export function updateRoomCounter() {
  roomCounterElement.textContent = `Room: ${gameConfig.currentRoom} / ${gameConfig.maxRooms}`;
}

function showWinScreen() {
  stopTimer();
  hideScreen('room');
  mobileControlElements.style.display = 'none';
  timerDisplayElement.style.display = 'none';
  barricadeButtonElement.style.display = 'none';
  winScreenTextElement.textContent = `You Escaped All ${gameConfig.maxRooms} Rooms!`;
  showScreen('winScreen');
}

function triggerJumpScare() {
  stopTimer();
  hideScreen('room');
  mobileControlElements.style.display = 'none';
  timerDisplayElement.style.display = 'none';
  barricadeButtonElement.style.display = 'none';
  showScreen('jumpScare');
  playSound('jumpscare');

  setTimeout(() => {
    showScreen('titleScreen');
    hideScreen('jumpScare');
    gameConfig.currentRoom = 1;
    updateRoomCounter();
  }, 1500);
}