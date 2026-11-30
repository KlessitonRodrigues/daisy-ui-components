import { Meta } from '@storybook/nextjs-vite';
import { Alert } from '../components/common/common.alert';

type Story = Meta<typeof Alert>;

export default {
  component: Alert,
  title: 'Common/Alert',
} satisfies Story;

export const Default = {
  args: {
    className: 'max-w-md',
    children: 'Sample alert content',
  },
} satisfies Story;
