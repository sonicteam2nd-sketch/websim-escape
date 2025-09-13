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

  // Gamemode elements
  const gamemodeCasualButton = document.getElementById('gamemodeCasualButton');
  const gamemodeTimeCrunchButton = document.getElementById('gamemodeTimeCrunchButton');
  const gamemodeBarricadeButton = document.getElementById('gamemodeBarricadeButton');
  const gamemodeTotemButton = document.getElementById('gamemodeTotemButton');
  const timerDisplay = document.getElementById('timerDisplay');
  const barricadeButton = document.getElementById('barricadeButton');
  const barricades = document.querySelectorAll('.barricade');
  const totemAnimation = document.getElementById('totemAnimation');

  let currentRoom = 1;
  let correctDirection = null;
  let transitioning = false;
  let currentSprite = 'spriteA';
  let maxRooms = 100;
  let difficulty = 'longer';
  let arrowColor = 'rgba(255, 255, 255, 0.5)'; // Not strictly used now, but kept for consistency
  let lastDirection = null; // Track the last correct direction

  let currentGamemode = 'casual'; // Default gamemode
  let timeLeft = 0;
  let timerInterval = null;
  let hasTotem = false;
  let roomHasBarricades = false;
  let barricadesRemoved = false;

  const JUMPSCARE_SOUND = new AudioContext();
  const JUMPSCARE_BLAST_SOUND = new AudioContext();
  let jumpScareBuffer;
  let jumpScareBlastBuffer;

  // Load sound effects
  async function loadSound(url, context) {
    const response = await fetch(url);
    const arrayBuffer = await response.arrayBuffer();
    return await context.decodeAudioData(arrayBuffer);
  }

  // Play sound effect
  function playSound(buffer, context) {
    if (!buffer) return;
    const source = context.createBufferSource();
    source.buffer = buffer;
    source.connect(context.destination);
    source.start(0);
  }

  loadSound('/jumpscare.mp3', JUMPSCARE_SOUND).then(buffer => { jumpScareBuffer = buffer; });
  loadSound('/blast.mp3', JUMPSCARE_BLAST_SOUND).then(buffer => { jumpScareBlastBuffer = buffer; });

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
    totemAnimation.style.display = 'none';

    currentRoom = 1;
    lastDirection = null; // Reset last direction for a new game
    difficulty = selectedDifficulty; // Store the selected difficulty
    barricadesRemoved = false; // Reset barricades state at start of game
    roomHasBarricades = false; // Reset barricades state at start of game

    switch (difficulty) {
      case 'casual':
        maxRooms = 25;
        if (currentGamemode === 'timeCrunch') timeLeft = 60; // 60 seconds for casual
        break;
      case 'long':
        maxRooms = 50;
        if (currentGamemode === 'timeCrunch') timeLeft = 90; // 90 seconds for long
        break;
      case 'longer':
        maxRooms = 100;
        if (currentGamemode === 'timeCrunch') timeLeft = 120; // 120 seconds for longer
        break;
      default:
        maxRooms = 100;
        if (currentGamemode === 'timeCrunch') timeLeft = 120;
    }

    if (currentGamemode === 'timeCrunch') {
      timerDisplay.style.display = 'block';
      startTimer();
    } else {
      timerDisplay.style.display = 'none';
      stopTimer();
    }

    if (currentGamemode === 'totem') {
      hasTotem = true;
    } else {
      hasTotem = false;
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

  function setGamemode(gamemode) {
    currentGamemode = gamemode;
    // Visually indicate selected gamemode, e.g., by adding a class
    document.querySelectorAll('#customizationScreen button[data-gamemode]').forEach(btn => {
      btn.classList.remove('selected-gamemode'); // You'd need to add a CSS class for this
    });
    document.querySelector(`#gamemode${gamemode.charAt(0).toUpperCase() + gamemode.slice(1)}Button`).classList.add('selected-gamemode');
  }

  function startTimer() {
    stopTimer(); // Clear any existing timer
    timerInterval = setInterval(() => {
      timeLeft--;
      timerDisplay.textContent = `Time: ${timeLeft}s`;
      if (timeLeft <= 0) {
        stopTimer();
        triggerJumpScare();
      }
    }, 1000);
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function generateRoom() {
    if (currentRoom > maxRooms) {
      showWinScreen();
      return;
    }

    arrows.forEach(arrow => {
      arrow.classList.remove('brightest');
      arrow.style.pointerEvents = 'auto'; // Re-enable all arrows by default for the new room
    });
    barricades.forEach(barricade => barricade.style.display = 'none');
    barricadeButton.style.display = 'none';
    roomHasBarricades = false;
    barricadesRemoved = false; // Reset for each new room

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

    // Barricade Gamemode Logic
    if (currentGamemode === 'barricade' && Math.random() < 0.5) { // 50% chance for barricades
      roomHasBarricades = true;
      arrows.forEach(arrow => arrow.style.pointerEvents = 'none'); // Disable arrows until barricades are removed
      mobileControls.querySelectorAll('button').forEach(btn => btn.style.pointerEvents = 'none'); // Disable mobile controls
      barricadeButton.style.display = 'block';
      
      // Display barricades on all exits
      barricades.forEach(barricade => {
        barricade.style.display = 'block';
      });
    } else {
      arrows.forEach(arrow => arrow.style.pointerEvents = 'auto'); // Enable arrows
      mobileControls.querySelectorAll('button').forEach(btn => btn.style.pointerEvents = 'auto'); // Enable mobile controls
    }

    console.log(`Room ${currentRoom}: Correct direction is ${correctDirection}`);
  }

  function removeBarricades() {
    if (currentGamemode === 'barricade' && roomHasBarricades && !barricadesRemoved) {
      barricades.forEach(barricade => barricade.style.display = 'none');
      barricadeButton.style.display = 'none';
      arrows.forEach(arrow => arrow.style.pointerEvents = 'auto'); // Re-enable arrows
      mobileControls.querySelectorAll('button').forEach(btn => btn.style.pointerEvents = 'auto'); // Re-enable mobile controls
      barricadesRemoved = true; // Mark barricades as removed for this room
      console.log('Barricades removed!');
    }
  }

  function checkDirection(selectedDirection) {
    if (transitioning) return;
    if (currentGamemode === 'barricade' && roomHasBarricades && !barricadesRemoved) {
      // Cannot move until barricades are removed
      console.log('Barricades block the way! Press the axe button.');
      return;
    }

    if (selectedDirection === correctDirection) {
      transitionToNextRoom();
    } else {
      if (currentGamemode === 'totem' && hasTotem) {
        // Trigger totem animation and give a second chance
        hasTotem = false; // Totem is used
        stopTimer(); // Pause timer for animation
        totemAnimation.style.display = 'flex';
        playSound(jumpScareBlastBuffer, JUMPSCARE_BLAST_SOUND);

        setTimeout(() => {
          totemAnimation.style.display = 'none';
          room.classList.remove('fade-out'); // Ensure room is visible
          transitioning = false;
          // Regenerate room, essentially giving a fresh start in the same room
          if (currentGamemode === 'timeCrunch') startTimer(); // Resume timer
          generateRoom();
        }, 1500); // Duration of the totem animation
      } else {
        triggerJumpScare();
      }
    }
  }

  function transitionToNextRoom() {
    transitioning = true;
    room.classList.add('fade-out');

    if (currentGamemode === 'timeCrunch') {
      stopTimer(); // Stop timer during transition
    }

    setTimeout(() => {
      currentRoom++;
      updateRoomCounter();
      room.classList.remove('fade-out');
      if (currentGamemode === 'timeCrunch') {
        // Reset timer for new room in Time Crunch
        switch (difficulty) {
          case 'casual': timeLeft = 60; break;
          case 'long': timeLeft = 90; break;
          case 'longer': timeLeft = 120; break;
          default: timeLeft = 120;
        }
        timerDisplay.textContent = `Time: ${timeLeft}s`;
        startTimer();
      }
      generateRoom();
      transitioning = false;
    }, 500);
  }

  function updateRoomCounter() {
    roomCounter.textContent = `Room: ${currentRoom} / ${maxRooms}`;
  }

  function showWinScreen() {
    stopTimer();
    room.style.display = 'none';
    mobileControls.style.display = 'none';
    timerDisplay.style.display = 'none';
    barricadeButton.style.display = 'none';
    winScreenText.textContent = `You Escaped All ${maxRooms} Rooms!`; // Update text
    winScreen.style.display = 'flex';
    // No auto-return to title, user clicks restart
    // setTimeout(() => {
    //   titleScreen.style.display = 'flex';
    //   winScreen.style.display = 'none';
    // }, 1500);
  }

  function triggerJumpScare() {
    stopTimer();
    room.style.display = 'none';
    mobileControls.style.display = 'none';
    timerDisplay.style.display = 'none';
    barricadeButton.style.display = 'none';
    jumpScare.style.display = 'flex';
    playSound(jumpScareBuffer, JUMPSCARE_SOUND);

    setTimeout(() => {
      titleScreen.style.display = 'flex';
      jumpScare.style.display = 'none';
      currentRoom = 1; // Reset room count on game over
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
    let barricadeColor = '#8B4513';
    let barricadeBorderColor = '#5a2c0f';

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
        barricadeColor = '#A0522D'; // Sienna
        barricadeBorderColor = '#8B4513'; // SaddleBrown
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
        barricadeColor = '#556B2F'; // DarkOliveGreen
        barricadeBorderColor = '#6B8E23'; // OliveDrab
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
        barricadeColor = '#4682B4'; // SteelBlue
        barricadeBorderColor = '#191970'; // MidnightBlue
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
        barricadeColor = '#B8860B'; // DarkGoldenrod
        barricadeBorderColor = '#DAA520'; // Goldenrod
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
        barricadeColor = '#D2691E'; // Chocolate
        barricadeBorderColor = '#B5651D'; // Peru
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
        barricadeColor = '#C71585'; // MediumVioletRed
        barricadeBorderColor = '#FF69B4'; // HotPink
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
        barricadeColor = '#800080'; // Purple
        barricadeBorderColor = '#4B0082'; // Indigo
        break;
      default:
        // Default theme values already set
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
    document.documentElement.style.setProperty('--barricade-color', barricadeColor);
    document.documentElement.style.setProperty('--barricade-border-color', barricadeBorderColor);
  }

  startButton.addEventListener('click', showDifficultySelect);
  settingsButton.addEventListener('click', showSettings);
  closeSettingsButton.addEventListener('click', closeSettings);
  restartButton.addEventListener('click', () => {
    winScreen.style.display = 'none'; // Hide win screen
    titleScreen.style.display = 'flex'; // Show title screen
    currentGamemode = 'casual'; // Reset gamemode for new game
    hasTotem = false; // Reset totem
    setGamemode('casual'); // Visually reset gamemode selection
    // Optional: Reset theme to default here or keep last chosen theme
    setTheme('default'); 
  });
  customizationButton.addEventListener('click', showCustomization);
  closeCustomizationButton.addEventListener('click', closeCustomization);
  spriteAButton.addEventListener('click', setSpriteA);
  spriteBButton.addEventListener('click', setSpriteB);
  spriteCButton.addEventListener('click', setSpriteC);
  instructionsButton.addEventListener('click', () => {
    let instructionsText = 'Instructions: Navigate through rooms by selecting the brightest arrow. Choose wisely, a wrong turn will lead to a jump scare!';
    
    // Add instructions for each gamemode
    instructionsText += '\n\n--- Gamemodes ---';
    instructionsText += '\n\nCasual: Regular gameplay with nothing new.';
    instructionsText += '\n\nTime Crunch: You now have a time limit. If you don\'t go through all rooms in time, you get jumpscared. Time limits are adjusted for each difficulty.';
    instructionsText += '\n\nBarricade: There is a 50/50 chance a room will have its exits covered in barricades. To get rid of the barricades and proceed, press the "🪓" button or the "X" key.';
    instructionsText += '\n\nTotem: You get one second try. If you get jumpscared while still having the second try, the creature will be blasted away. However, if you get jumpscared again, it\'s OVER!';

    alert(instructionsText);
  });

  // Gamemode selection listeners
  gamemodeCasualButton.addEventListener('click', () => setGamemode('casual'));
  gamemodeTimeCrunchButton.addEventListener('click', () => setGamemode('timeCrunch'));
  gamemodeBarricadeButton.addEventListener('click', () => setGamemode('barricade'));
  gamemodeTotemButton.addEventListener('click', () => setGamemode('totem'));
  barricadeButton.addEventListener('click', removeBarricades);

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
    // Only allow keyboard controls if no special screen is active (title, settings, customization, difficulty, win, jumpscare)
    const isGameActive = room.style.display === 'block' && jumpScare.style.display === 'none' && totemAnimation.style.display === 'none';
    const canMove = currentGamemode !== 'barricade' || (currentGamemode === 'barricade' && barricadesRemoved);

    if (isGameActive && !transitioning) { // Always check for moves, barricade status checked in checkDirection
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
        case 'x': // 'x' key for barricade
          if (currentGamemode === 'barricade' && roomHasBarricades && !barricadesRemoved) {
            removeBarricades();
          }
          break;
      }
    }
  });

  casualButton.addEventListener('click', () => startGame('casual'));
  longButton.addEventListener('click', () => startGame('long'));
  longerButton.addEventListener('click', () => startGame('longer'));

  // Initial setup for gamemode selection display
  setGamemode('casual');
});