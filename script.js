document.addEventListener('DOMContentLoaded', () => {
  const gameContainer = document.getElementById('gameContainer');
  const titleScreen = document.getElementById('titleScreen');
  const startButton = document.getElementById('startButton');
  const settingsButton = document.getElementById('settingsButton');
  const settingsScreen = document.getElementById('settingsScreen');
  const closeSettingsButton = document.getElementById('closeSettingsButton');
  const room = document.getElementById('room');
  const arrows = document.querySelectorAll('.arrow');
  const winScreen = document.getElementById('winScreen');
  const restartButton = document.getElementById('restartButton');
  const mobileControls = document.getElementById('mobileControls');
  const upButton = document.getElementById('upButton');
  const downButton = document.getElementById('downButton');
  const leftButton = document.getElementById('leftButton');
  const rightButton = document.getElementById('rightButton');
  const roomCounter = document.getElementById('roomCounter');
  const jumpScare = document.getElementById('jumpScare');
  const customizationButton = document.getElementById('customizationButton');
  const customizationScreen = document.getElementById('customizationScreen');
  const spriteAButton = document.getElementById('spriteAButton');
  const spriteBButton = document.getElementById('spriteBButton');
  const spriteCButton = document.getElementById('spriteCButton');
  const closeCustomizationButton = document.getElementById('closeCustomizationButton');
  const player = document.getElementById('player');
  const difficultySelectScreen = document.getElementById('difficultySelectScreen');
  const casualButton = document.getElementById('casualButton');
  const longButton = document.getElementById('longButton');
  const longerButton = document.getElementById('longerButton');
  const defaultArrowColor = document.getElementById('defaultArrowColor');
  const redArrowColor = document.getElementById('redArrowColor');
  const greenArrowColor = document.getElementById('greenArrowColor');
  const blueArrowColor = document.getElementById('blueArrowColor');
  const yellowArrowColor = document.getElementById('yellowArrowColor');
  const orangeArrowColor = document.getElementById('orangeArrowColor');
  const pinkArrowColor = document.getElementById('pinkArrowColor');
  const purpleArrowColor = document.getElementById('purpleArrowColor');
  const instructionsButton = document.getElementById('instructionsButton');
  const winScreenText = document.getElementById('winScreenText');

  let currentRoom = 1;
  let correctDirection = null;
  let transitioning = false;
  let currentSprite = 'spriteA';
  let maxRooms = 100;
  let difficulty = 'longer';
  let arrowColor = 'rgba(255, 255, 255, 0.5)';
  let lastDirection = null; // Track the last correct direction

  function showDifficultySelect() {
    titleScreen.style.display = 'none';
    difficultySelectScreen.style.display = 'flex';
  }

  function startGame(selectedDifficulty) {
    difficultySelectScreen.style.display = 'none';
    titleScreen.style.display = 'none';
    room.style.display = 'block';
    winScreen.style.display = 'none';
    mobileControls.style.display = 'grid';
    jumpScare.style.display = 'none';
    customizationScreen.style.display = 'none';
    currentRoom = 1;
    lastDirection = null; // Reset last direction for a new game
    difficulty = selectedDifficulty; // Store the selected difficulty

    switch (difficulty) {
      case 'casual':
        maxRooms = 25;
        break;
      case 'long':
        maxRooms = 50;
        break;
      case 'longer':
        maxRooms = 100;
        break;
      default:
        maxRooms = 100;
    }

    generateRoom();
    updateRoomCounter();
  }

  function showSettings() {
    titleScreen.style.display = 'none';
    settingsScreen.style.display = 'flex';
    customizationScreen.style.display = 'none';
  }

  function closeSettings() {
    titleScreen.style.display = 'flex';
    settingsScreen.style.display = 'none';
  }

  function showCustomization() {
    titleScreen.style.display = 'none';
    customizationScreen.style.display = 'flex';
    settingsScreen.style.display = 'none';
  }

  function closeCustomization() {
    titleScreen.style.display = 'flex';
    customizationScreen.style.display = 'none';
  }

  function setSpriteA() {
    player.style.backgroundImage = "url('/IMG_1481.png')";
    currentSprite = 'spriteA';
  }

  function setSpriteB() {
    player.style.backgroundImage = "url('/IMG_1447.png')";
    currentSprite = 'spriteB';
  }

  function setSpriteC() {
    player.style.backgroundImage = "url('/Dogday_now_with_spot.webp')";
    currentSprite = 'spriteC';
  }

  function generateRoom() {
    if (currentRoom > maxRooms) {
      showWinScreen();
      return;
    }

    arrows.forEach(arrow => arrow.classList.remove('brightest'));

    const directions = ['up', 'down', 'left', 'right'];
    let possibleDirections = [...directions];

    // Remove the opposite direction from possible choices to avoid feeling like going back
    if (lastDirection) {
      switch (lastDirection) {
        case 'up':
          possibleDirections = possibleDirections.filter(dir => dir !== 'down');
          break;
        case 'down':
          possibleDirections = possibleDirections.filter(dir => dir !== 'up');
          break;
        case 'left':
          possibleDirections = possibleDirections.filter(dir => dir !== 'right');
          break;
        case 'right':
          possibleDirections = possibleDirections.filter(dir => dir !== 'left');
          break;
      }
    }

    // If for some reason there are no possible directions left (shouldn't happen with 4 directions),
    // revert to all directions to prevent errors.
    if (possibleDirections.length === 0) {
        possibleDirections = directions;
    }
    
    correctDirection = possibleDirections[Math.floor(Math.random() * possibleDirections.length)];
    lastDirection = correctDirection; // Update lastDirection for the next room

    const correctArrow = document.querySelector(`.arrow[data-direction="${correctDirection}"]`);
    correctArrow.classList.add('brightest');

    console.log(`Room ${currentRoom}: Correct direction is ${correctDirection}`);
  }

  function checkDirection(selectedDirection) {
    if (transitioning) return;

    if (selectedDirection === correctDirection) {
      transitionToNextRoom();
    } else {
      triggerJumpScare();
    }
  }

  function transitionToNextRoom() {
    transitioning = true;
    room.classList.add('fade-out');

    setTimeout(() => {
      currentRoom++;
      updateRoomCounter();
      room.classList.remove('fade-out');
      generateRoom();
      transitioning = false;
    }, 500);
  }

  function updateRoomCounter() {
    roomCounter.textContent = `Room: ${currentRoom} / ${maxRooms}`;
  }

  function showWinScreen() {
    room.style.display = 'none';
    mobileControls.style.display = 'none';
    winScreenText.textContent = `You Escaped All ${maxRooms} Rooms!`; // Update text
    winScreen.style.display = 'flex';
    setTimeout(() => {
      titleScreen.style.display = 'flex';
      winScreen.style.display = 'none';
    }, 1500);
  }

  function triggerJumpScare() {
    room.style.display = 'none';
    mobileControls.style.display = 'none';
    jumpScare.style.display = 'flex';

    setTimeout(() => {
      titleScreen.style.display = 'flex';
      jumpScare.style.display = 'none';
      currentRoom = 1;
      updateRoomCounter();
    }, 1500); 
  }

  function setTheme(theme) {
    let backgroundColor = '#222';
    let textColor = '#fff';
    let borderColor = '#fff';
    let buttonColor = '#4CAF50';
    let buttonTextColor = 'white';
    let mobileButtonColor = '#333';
    let roomColor = '#333';
    let arrowColor = 'rgba(255, 255, 255, 0.5)';
    let arrowBrightestColor = 'rgba(255, 255, 255, 1)';
    let arrowHoverColor = 'rgba(255, 255, 255, 0.8)';

    switch (theme) {
      case 'red':
        backgroundColor = '#440000';
        textColor = '#FFDDDD';
        borderColor = '#FFDDDD';
        buttonColor = '#880000';
        mobileButtonColor = '#660000';
        roomColor = '#660000';
        arrowColor = 'rgba(255, 0, 0, 0.5)';
        arrowBrightestColor = 'rgba(255, 0, 0, 1)';
        arrowHoverColor = 'rgba(255, 100, 100, 0.8)';
        break;
      case 'green':
        backgroundColor = '#004400';
        textColor = '#DDFFDD';
        borderColor = '#DDFFDD';
        buttonColor = '#008800';
        mobileButtonColor = '#006600';
        roomColor = '#006600';
        arrowColor = 'rgba(0, 255, 0, 0.5)';
        arrowBrightestColor = 'rgba(0, 255, 0, 1)';
        arrowHoverColor = 'rgba(100, 255, 100, 0.8)';
        break;
      case 'blue':
        backgroundColor = '#000044';
        textColor = '#DDDDFF';
        borderColor = '#DDDDFF';
        buttonColor = '#000088';
        mobileButtonColor = '#000066';
        roomColor = '#000066';
        arrowColor = 'rgba(0, 0, 255, 0.5)';
        arrowBrightestColor = 'rgba(0, 0, 255, 1)';
        arrowHoverColor = 'rgba(100, 100, 255, 0.8)';
        break;
      case 'yellow':
        backgroundColor = '#444400';
        textColor = '#FFFFDD';
        borderColor = '#FFFFDD';
        buttonColor = '#888800';
        mobileButtonColor = '#666600';
        roomColor = '#666600';
        arrowColor = 'rgba(255, 255, 0, 0.5)';
        arrowBrightestColor = 'rgba(255, 255, 0, 1)';
        arrowHoverColor = 'rgba(255, 255, 100, 0.8)';
        break;
      case 'orange':
        backgroundColor = '#442200';
        textColor = '#FFDDBB';
        borderColor = '#FFDDBB';
        buttonColor = '#884400';
        mobileButtonColor = '#663300';
        roomColor = '#663300';
        arrowColor = 'rgba(255, 165, 0, 0.5)';
        arrowBrightestColor = 'rgba(255, 165, 0, 1)';
        arrowHoverColor = 'rgba(255, 200, 100, 0.8)';
        break;
      case 'pink':
        backgroundColor = '#440022';
        textColor = '#FFDDEE';
        borderColor = '#FFDDEE';
        buttonColor = '#880044';
        mobileButtonColor = '#660033';
        roomColor = '#660033';
        arrowColor = 'rgba(255, 192, 203, 0.5)';
        arrowBrightestColor = 'rgba(255, 192, 203, 1)';
        arrowHoverColor = 'rgba(255, 220, 230, 0.8)';
        break;
      case 'purple':
        backgroundColor = '#220044';
        textColor = '#EEDDFF';
        borderColor = '#EEDDFF';
        buttonColor = '#440088';
        mobileButtonColor = '#330066';
        roomColor = '#330066';
        arrowColor = 'rgba(128, 0, 128, 0.5)';
        arrowBrightestColor = 'rgba(128, 0, 128, 1)';
        arrowHoverColor = 'rgba(180, 100, 180, 0.8)';
        break;
      default:
        break;
    }

    document.documentElement.style.setProperty('--background-color', backgroundColor);
    document.documentElement.style.setProperty('--text-color', textColor);
    document.documentElement.style.setProperty('--border-color', borderColor);
    document.documentElement.style.setProperty('--button-color', buttonColor);
    document.documentElement.style.setProperty('--button-text-color', buttonTextColor);
    document.documentElement.style.setProperty('--mobile-button-color', mobileButtonColor);
    document.documentElement.style.setProperty('--room-color', roomColor);
    document.documentElement.style.setProperty('--arrow-color', arrowColor);
    document.documentElement.style.setProperty('--arrow-brightest-color', arrowBrightestColor);
    document.documentElement.style.setProperty('--arrow-hover-color', arrowHoverColor);
  }

  startButton.addEventListener('click', showDifficultySelect);
  settingsButton.addEventListener('click', showSettings);
  closeSettingsButton.addEventListener('click', closeSettings);
  restartButton.addEventListener('click', () => startGame(difficulty)); // Use the stored difficulty
  customizationButton.addEventListener('click', showCustomization);
  closeCustomizationButton.addEventListener('click', closeCustomization);
  spriteAButton.addEventListener('click', setSpriteA);
  spriteBButton.addEventListener('click', setSpriteB);
  spriteCButton.addEventListener('click', setSpriteC);
  instructionsButton.addEventListener('click', () => alert('Instructions: Navigate through rooms by selecting the brightest arrow. Choose wisely, a wrong turn will lead to a jump scare!'));

  defaultArrowColor.addEventListener('click', () => setTheme('default'));
  redArrowColor.addEventListener('click', () => setTheme('red'));
  greenArrowColor.addEventListener('click', () => setTheme('green'));
  blueArrowColor.addEventListener('click', () => setTheme('blue'));
  yellowArrowColor.addEventListener('click', () => setTheme('yellow'));
  orangeArrowColor.addEventListener('click', () => setTheme('orange'));
  pinkArrowColor.addEventListener('click', () => setTheme('pink'));
  purpleArrowColor.addEventListener('click', () => setTheme('purple'));

  arrows.forEach(arrow => {
    arrow.addEventListener('click', () => {
      checkDirection(arrow.dataset.direction);
    });
  });

  upButton.addEventListener('click', () => checkDirection('up'));
  downButton.addEventListener('click', () => checkDirection('down'));
  leftButton.addEventListener('click', () => checkDirection('left'));
  rightButton.addEventListener('click', () => checkDirection('right'));

  document.addEventListener('keydown', (event) => {
    switch (event.key) {
      case 'ArrowUp':
        checkDirection('up');
        break;
      case 'ArrowDown':
        checkDirection('down');
        break;
      case 'ArrowLeft':
        checkDirection('left');
        break;
      case 'ArrowRight':
        checkDirection('right');
        break;
    }
  });

  casualButton.addEventListener('click', () => startGame('casual'));
  longButton.addEventListener('click', () => startGame('long'));
  longerButton.addEventListener('click', () => startGame('longer'));
});