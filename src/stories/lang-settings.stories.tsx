import { Meta } from '@storybook/nextjs-vite';
import { LangSettings } from '../components/settings/settings.lang';

type Story = Meta<typeof LangSettings>;

export default {
  component: LangSettings,
  title: 'Settings/LangSettings',
} satisfies Story;

export const Default = {
  args: {},
} satisfies Story;
