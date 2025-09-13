// Manages which screen is visible

const screens = {
    loadingScreen: document.getElementById('loadingScreen'),
    titleScreen: document.getElementById('titleScreen'),
    difficultySelectScreen: document.getElementById('difficultySelectScreen'),
    settingsScreen: document.getElementById('settingsScreen'),
    customizationScreen: document.getElementById('customizationScreen'),
    room: document.getElementById('room'),
    winScreen: document.getElementById('winScreen'),
    jumpScare: document.getElementById('jumpScare'),
    totemAnimation: document.getElementById('totemAnimation'),
};

export function showScreen(screenName) {
    if (screens[screenName]) {
        // Hide all screens first
        Object.values(screens).forEach(screen => {
            if (screen) screen.style.display = 'none';
        });

        // Then show the requested screen
        screens[screenName].style.display = 'flex';
        // Special case for 'room' screen to use 'block' display
        if (screenName === 'room') {
            screens[screenName].style.display = 'block';
        }
    } else {
        console.warn(`Screen '${screenName}' not found.`);
    }
}

export function hideScreen(screenName) {
    if (screens[screenName]) {
        screens[screenName].style.display = 'none';
    } else {
        console.warn(`Screen '${screenName}' not found.`);
    }
}

export function setupInitialScreen() {
    // Hide all screens initially, then show the loading screen
    Object.values(screens).forEach(screen => {
        if (screen) screen.style.display = 'none';
    });
    showScreen('loadingScreen');
}