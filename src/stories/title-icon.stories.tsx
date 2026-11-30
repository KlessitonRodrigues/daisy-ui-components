import { Meta } from '@storybook/nextjs-vite';
import { TitleIcon } from '../components/common/common.title.Icon';

type Story = Meta<typeof TitleIcon>;

export default {
  component: TitleIcon,
  title: 'Common/TitleIcon',
} satisfies Story;

export const Default = {
  args: {
    title: 'Sample Title',
    icon: 'info',
  },
} satisfies Story;
