import { Meta } from '@storybook/nextjs-vite';
import { SwapElements } from '../components/common/common.swap.elements';
import { Icons } from '../components/common/common.icon';

type Story = Meta<typeof SwapElements>;

export default {
  component: SwapElements,
  title: 'Common/SwapElements',
} satisfies Story;

export const Default = {
  args: {
    active: false,
    swapEffect: 'rotate',
    onElement: <Icons iconType="sun" />,
    offElement: <Icons iconType="moon" />,
  },
} satisfies Story;
