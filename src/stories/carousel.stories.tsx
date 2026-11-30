import { Meta } from '@storybook/nextjs-vite';
import { Carousel } from '../components/common/common.carousel';

type Story = Meta<typeof Carousel>;

export default {
  component: Carousel,
  title: 'Common/Carousel',
} satisfies Story;

export const Default = {
  args: {
    height: 500,
    items: [
      {
        imgUrl: 'https://via.placeholder.com/800x500',
        content: <div className="p-10 text-white text-2xl">Slide 1 Content</div>,
      },
      {
        imgUrl: 'https://via.placeholder.com/800x500',
        content: <div className="p-10 text-white text-2xl">Slide 2 Content</div>,
      },
    ],
  },
} satisfies Story;
