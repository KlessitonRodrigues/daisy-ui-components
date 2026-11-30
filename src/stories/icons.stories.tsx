import { Meta } from '@storybook/nextjs-vite';

import { Icons } from '../components/common/common.icon';

type Story = Meta<typeof Icons>;

export default {
  component: Icons,
  title: 'Common/Icons',
} satisfies Story;

export const Default = {
  args: {
    iconType: 'email',
    iconSize: '1.4rem',
  },
} satisfies Story;
