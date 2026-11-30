import { Meta } from '@storybook/nextjs-vite';
import { IconButton } from '../components/common/common.button.icon';

type Story = Meta<typeof IconButton>;

export default {
  component: IconButton,
  title: 'Common/IconButton',
} satisfies Story;

export const Default = {
  args: {
    iconType: 'info',
    iconSize: '1.2rem',
    children: 'Click Me',
    color: 'primary',
    variant: 'square',
  },
} satisfies Story;
