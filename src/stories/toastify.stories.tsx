import { Meta } from '@storybook/nextjs-vite';
import { Toastify } from '../components/common/common.toastify';

type Story = Meta<typeof Toastify>;

export default {
  component: Toastify,
  title: 'Common/Toastify',
} satisfies Story;

export const Default = {
  args: {},
} satisfies Story;
