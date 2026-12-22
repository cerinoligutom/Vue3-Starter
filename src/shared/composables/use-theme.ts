import { useColorMode } from '@vueuse/core';

const theme = useColorMode({
  selector: 'html', // put on html
  attribute: 'class', // as a class
  modes: {
    light: 'light-theme', // the key (e.g. 'light', 'dark') is the internal value
    dark: 'dark-theme', // the value (e.g. 'light-theme', 'dark-theme') will be the class name
  },
  storageKey: 'theme',
});

export const useTheme = () => {
  function toggleTheme() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark';
  }

  return {
    theme,
    toggleTheme,
  };
};
