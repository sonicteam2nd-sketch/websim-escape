import { gameConfig, initializeGame, resetGame, updateRoomCounter, checkDirection, removeBarricades, setGamemode } from './gameLogic.js';
import { showScreen, hideScreen, setupInitialScreen } from './screenManager.js';
import { applyTheme, applySprite, setSelectedGamemodeButton } from './customizationManager.js';
import { playSound, loadSoundEffect } from './soundManager.js';

document.addEventListener('DOMContentLoaded', async () => {
  const gameContainer = document.getElementById('gameContainer');
  const player = document.getElementById('player');
  const arrows = document.querySelectorAll('.arrow');
  const mobileControls = document.getElementById('mobileControls');
  const barricadeButton = document.getElementById('barricadeButton');
  const winScreenText = document.getElementById('winScreenText');

  setupInitialScreen(); // Show loading screen initially

  // Load sound effects
  await loadSoundEffect('jumpscare', '/jumpscare.mp3');
  await loadSoundEffect('blast', '/blast.mp3');

  // Initialize game state and UI
  initializeGame(player, arrows, mobileControls, barricadeButton, winScreenText);
  
  // After everything is loaded and initialized, show the title screen
  hideScreen('loadingScreen');
  showScreen('titleScreen');

  // Event Listeners for Title Screen
  document.getElementById('startButton').addEventListener('click', () => showScreen('difficultySelectScreen'));
  document.getElementById('settingsButton').addEventListener('click', () => showScreen('settingsScreen'));
  document.getElementById('customizationButton').addEventListener('click', () => showScreen('customizationScreen'));
  document.getElementById('instructionsButton').addEventListener('click', () => {
    let instructionsText = 'Instructions: Navigate through rooms by selecting the brightest arrow. Choose wisely, a wrong turn will lead to a jump scare!';
    
    // Add instructions for each gamemode
    instructionsText += '\n\n--- Gamemodes ---';
    instructionsText += '\n\nCasual: Regular gameplay with nothing new.';
    instructionsText += '\n\nTime Crunch: You now have a time limit. If you don\'t go through all rooms in time, you get jumpscared. Time limits are adjusted for each difficulty.';
    instructionsText += '\n\nBarricade: There is a 50/50 chance a room will have its exits covered in barricades. To get rid of the barricades and proceed, press the "🪓" button or the "X" key.';
    instructionsText += '\n\nTotem: You get one second try. If you get jumpscared while still having the second try, the creature will be blasted away. However, if you get jumpscared again, it\'s OVER!';
    instructionsText += '\n\nEvery Gamemode (Except for Totem) At Once: Experience the challenge of Time Crunch and Barricade combined!';

    alert(instructionsText);
  });

  // Event Listeners for Difficulty Select Screen
  document.getElementById('difficultySelectScreen').querySelectorAll('button').forEach(button => {
    button.addEventListener('click', (event) => {
      gameConfig.difficulty = event.target.dataset.difficulty;
      resetGame(); // Reset game state and start
    });
  });

  // Event Listeners for Settings Screen
  document.getElementById('closeSettingsButton').addEventListener('click', () => showScreen('titleScreen'));

  // Event Listeners for Customization Screen
  document.getElementById('spriteAButton').addEventListener('click', () => applySprite('spriteA'));
  document.getElementById('spriteBButton').addEventListener('click', () => applySprite('spriteB'));
  document.getElementById('spriteCButton').addEventListener('click', () => applySprite('spriteC'));
  
  document.getElementById('defaultArrowColor').addEventListener('click', () => applyTheme('default'));
  document.getElementById('redArrowColor').addEventListener('click', () => applyTheme('red'));
  document.getElementById('greenArrowColor').addEventListener('click', () => applyTheme('green'));
  document.getElementById('blueArrowColor').addEventListener('click', () => applyTheme('blue'));
  document.getElementById('yellowArrowColor').addEventListener('click', () => applyTheme('yellow'));
  document.getElementById('orangeArrowColor').addEventListener('click', () => applyTheme('orange'));
  document.getElementById('pinkArrowColor').addEventListener('click', () => applyTheme('pink'));
  document.getElementById('purpleArrowColor').addEventListener('click', () => applyTheme('purple'));

  document.getElementById('gamemodeCasualButton').addEventListener('click', () => setGamemode('casual'));
  document.getElementById('gamemodeTimeCrunchButton').addEventListener('click', () => setGamemode('timeCrunch'));
  document.getElementById('gamemodeBarricadeButton').addEventListener('click', () => setGamemode('barricade'));
  document.getElementById('gamemodeTotemButton').addEventListener('click', () => setGamemode('totem'));
  document.getElementById('gamemodeAllAtOnceButton').addEventListener('click', () => setGamemode('allAtOnce'));

  document.getElementById('closeCustomizationButton').addEventListener('click', () => showScreen('titleScreen'));

  // Event Listener for Win Screen
  document.getElementById('restartButton').addEventListener('click', () => {
    showScreen('titleScreen');
    gameConfig.currentGamemode = 'casual'; // Reset gamemode for new game
    gameConfig.hasTotem = false; // Reset totem
    setSelectedGamemodeButton('casual'); // Visually reset gamemode selection
    applyTheme('default'); // Reset theme to default
  });

  // Event Listeners for Game Controls (arrows and mobile buttons)
  arrows.forEach(arrow => {
    arrow.addEventListener('click', () => {
      checkDirection(arrow.dataset.direction);
    });
  });

  document.getElementById('upButton').addEventListener('click', () => checkDirection('up'));
  document.getElementById('downButton').addEventListener('click', () => checkDirection('down'));
  document.getElementById('leftButton').addEventListener('click', () => checkDirection('left'));
  document.getElementById('rightButton').addEventListener('click', () => checkDirection('right'));

  // Event Listener for Barricade Button
  barricadeButton.addEventListener('click', removeBarricades);

  // Keyboard controls
  document.addEventListener('keydown', (event) => {
    const isGameActive = document.getElementById('room').style.display === 'block' && document.getElementById('jumpScare').style.display === 'none' && document.getElementById('totemAnimation').style.display === 'none';

    if (isGameActive && !gameConfig.transitioning) {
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
        case 'x':
          if (gameConfig.isBarricade && gameConfig.roomHasBarricades && !gameConfig.barricadesRemoved) {
            removeBarricades();
          }
          break;
      }
    }
  });

  // Initial setup for gamemode selection display
  setSelectedGamemodeButton('casual');
  applySprite('spriteA'); // Set initial sprite
  applyTheme('default'); // Apply default theme
});