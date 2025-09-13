// Manages sprite and color theme customizations

const player = document.getElementById('player');

export function applySprite(spriteName) {
    switch (spriteName) {
      case 'spriteA':
        player.style.backgroundImage = "url('/IMG_1481.png')";
        break;
      case 'spriteB':
        player.style.backgroundImage = "url('/IMG_1447.png')";
        break;
      case 'spriteC':
        player.style.backgroundImage = "url('/Dogday_now_with_spot.webp')";
        break;
    }
}

export function applyTheme(theme) {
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

export function setSelectedGamemodeButton(gamemode) {
  document.querySelectorAll('#customizationScreen button[data-gamemode]').forEach(btn => {
    btn.classList.remove('selected-gamemode');
  });
  const button = document.querySelector(`#gamemode${gamemode.charAt(0).toUpperCase() + gamemode.slice(1)}Button`);
  if (button) {
    button.classList.add('selected-gamemode');
  }
}
