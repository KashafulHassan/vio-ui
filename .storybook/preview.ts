import type { Preview } from '@storybook/react-vite';
import '../src/theme.css';

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Color theme',
      toolbar: {
        title: 'Theme',
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'light' },
  decorators: [
    (Story, context) => {
      const dark = context.globals.theme === 'dark';
      // Apply to BOTH the current document (iframe) and its root element
      const root = document.documentElement;
      root.classList.toggle('dark', dark);
      // also expose for debugging
      root.style.colorScheme = dark ? 'dark' : 'light';
      return Story();
    },
  ],
  parameters: {
    controls: { expanded: true },
    a11y: { test: 'todo' },
  },
};

export default preview;