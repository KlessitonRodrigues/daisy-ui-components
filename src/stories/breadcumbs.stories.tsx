import { Meta } from '@storybook/nextjs-vite';
import { Breadcumbs } from '../components/common/common.breadcumbs';

type Story = Meta<typeof Breadcumbs>;

export default {
  component: Breadcumbs,
  title: 'Common/Breadcumbs',
} satisfies Story;

export const Default = {
  args: {
    items: [
      { label: 'Home', icon: 'home', href: '/' },
      { label: 'Settings', icon: 'settings', href: '/settings' },
      { label: 'Profile', icon: 'user' },
    ],
  },
} satisfies Story;
