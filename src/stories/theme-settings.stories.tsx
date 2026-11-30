import { Meta } from '@storybook/nextjs-vite';
import { ThemeSettings } from '../components/settings/settings.theme';

type Story = Meta<typeof ThemeSettings>;

export default {
  component: ThemeSettings,
  title: 'Settings/ThemeSettings',
} satisfies Story;

export const Default = {
  args: {},
} satisfies Story;
