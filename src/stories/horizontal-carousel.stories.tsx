import { Meta } from '@storybook/nextjs-vite';
import { HorizontalCarousel } from '../components/common/common.carousel.horizontal';

type Story = Meta<typeof HorizontalCarousel>;

export default {
  component: HorizontalCarousel,
  title: 'Common/HorizontalCarousel',
} satisfies Story;

export const Default = {
  args: {
    selected: 0,
    items: [
      { imageSrc: 'https://via.placeholder.com/1000x450' },
      { imageSrc: 'https://via.placeholder.com/1000x450' },
      { imageSrc: 'https://via.placeholder.com/1000x450' },
    ],
    handleChangeSelected: (index: number) => console.log('Selected index:', index),
  },
} satisfies Story;
