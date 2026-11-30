import { Meta } from '@storybook/nextjs-vite';
import { ImageBox } from '../components/common/ImageBox';

type Story = Meta<typeof ImageBox>;

export default {
  component: ImageBox,
  title: 'Common/ImageBox',
} satisfies Story;

export const Default = {
  args: {
    src: 'https://via.placeholder.com/400',
    alt: 'Sample Image',
    width: 400,
    height: 300,
  },
} satisfies Story;
