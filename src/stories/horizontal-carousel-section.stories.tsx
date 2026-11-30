import { Meta } from '@storybook/nextjs-vite';
import { HorizontalCarouselSection } from '../components/showcase/showcase.horizontal.carousel';

type Story = Meta<typeof HorizontalCarouselSection>;

export default {
  component: HorizontalCarouselSection,
  title: 'Showcase/HorizontalCarouselSection',
} satisfies Story;

export const Default = {
  args: {
    id: 'carousel-section',
    title: 'Testimonials',
    items: [
      { title: 'Great experience with the product!', imageSrc: 'https://via.placeholder.com/150' },
      { title: 'The support team is amazing.', imageSrc: 'https://via.placeholder.com/150' },
      { title: 'Highly recommended for everyone.', imageSrc: 'https://via.placeholder.com/150' },
    ],
  },
} satisfies Story;
