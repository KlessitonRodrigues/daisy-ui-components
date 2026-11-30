import { Meta } from '@storybook/nextjs-vite';
import { ReadSettings } from '../components/settings/settings.load';

type Story = Meta<typeof ReadSettings>;

export default {
  component: ReadSettings,
  title: 'Settings/ReadSettings',
} satisfies Story;

export const Default = {
  args: {},
} satisfies Story;
