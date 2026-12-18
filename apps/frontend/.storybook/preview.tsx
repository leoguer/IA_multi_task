import { definePreview } from '@storybook/react-vite'
import { useLayoutEffect } from 'react'
import '../src/styles/main.scss'

export default definePreview({
  addons: [],
  decorators: [
    (Story, { globals }) => {
      const theme = globals.backgrounds?.value === 'dark' ? 'dark' : 'light';
      useLayoutEffect(() => {
        document.documentElement.dataset.theme = theme;
      }, [theme]);
      return <Story />;
    },
  ],
  parameters: {
    backgrounds: {
      options: {
        light: { name: 'light', value: 'var(--color-background, #fff)' },
        dark: { name: 'dark', value: 'var(--color-background, #0f172a)' },
      },
    },
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
  },
});
