export function getThemePalette(theme) {
  const palettes = {
    sunny: {
      background: 'linear-gradient(160deg, #f7b267 0%, #fce38a 100%)',
      surface: 'rgba(109, 58, 20, 0.16)',
      text: '#2b1606',
      muted: '#6d4a27',
    },
    cloudy: {
      background: 'linear-gradient(160deg, #cfd8dc 0%, #eceff1 100%)',
      surface: 'rgba(255, 255, 255, 0.45)',
      text: '#24313a',
      muted: '#52616b',
    },
    rainy: {
      background: 'linear-gradient(160deg, #314755 0%, #26a0da 100%)',
      surface: 'rgba(10, 28, 43, 0.28)',
      text: '#f5fbff',
      muted: '#d0e6f2',
    },
    stormy: {
      background: 'linear-gradient(160deg, #232526 0%, #414345 100%)',
      surface: 'rgba(255, 255, 255, 0.12)',
      text: '#f5f7fa',
      muted: '#d5dbe3',
    },
    cool: {
      background: 'linear-gradient(160deg, #7f9eb2 0%, #dbe7f0 100%)',
      surface: 'rgba(255, 255, 255, 0.32)',
      text: '#183247',
      muted: '#47657a',
    },
    neutral: {
      background: 'linear-gradient(160deg, #d7d2cc 0%, #f8f5f2 100%)',
      surface: 'rgba(255, 255, 255, 0.52)',
      text: '#2d2a26',
      muted: '#6a625a',
    },
  };

  return palettes[theme] || palettes.neutral;
}

export function applyTheme(root, themeName) {
  const palette = getThemePalette(themeName);
  root.dataset.theme = themeName;
  root.style.setProperty('--app-background', palette.background);
  root.style.setProperty('--card-surface', palette.surface);
  root.style.setProperty('--text-color', palette.text);
  root.style.setProperty('--muted-color', palette.muted);
}
