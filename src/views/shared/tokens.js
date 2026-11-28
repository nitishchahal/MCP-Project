// Design tokens: colours for light and dark mode.
const TOKENS = {
  light: {
    '--bg': '#F1F4F0',
    '--surface': '#FFFFFF',
    '--ink': '#14201A',
    '--muted': '#5A6A5F',
    '--line': '#D5DCD3',
    '--brand': '#14201A',
    '--on-brand': '#F1F4F0',
    '--red': '#B93415',
    '--green': '#1A6B43',
    '--amber': '#9A5F09',
    '--blue': '#235079',
    '--focus': '#235079',
  },
  dark: {
    '--bg': '#101612',
    '--surface': '#18211B',
    '--ink': '#E8EFE9',
    '--muted': '#97A89C',
    '--line': '#2B372E',
    '--brand': '#E8EFE9',
    '--on-brand': '#101612',
    '--red': '#F2775A',
    '--green': '#5FC48D',
    '--amber': '#E6AB4F',
    '--blue': '#80B3E6',
    '--focus': '#80B3E6',
  },
};

const tokensToCss = (map) => Object.entries(map).map(([k, v]) => `${k}:${v}`).join(';');

module.exports = { TOKENS, tokensToCss };
