import { Meta } from '@storybook/nextjs-vite';

import { Badge } from '../components/common/common.badge';

type Story = Meta<typeof Badge>;

export default {
  component: Badge,
  title: 'Common/Badge',
} satisfies Story;

export const Default = {
  args: {
    content: 5,
    size: 'xs',
    color: 'primary',
    children: <div className="p-2 bg-gray-200 rounded">Icon or Element</div>,
  },
} satisfies Story;
