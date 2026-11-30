import { Meta } from '@storybook/nextjs-vite';
import { CardListAndImagesSection } from '../components/showcase/showcase.card.list.images';

type Story = Meta<typeof CardListAndImagesSection>;

export default {
  component: CardListAndImagesSection,
  title: 'Showcase/CardListAndImagesSection',
} satisfies Story;

export const Default = {
  args: {
    id: 'features',
    title: 'Our Features',
    description: 'Explore the powerful features of our platform designed for efficiency.',
    buttonText: 'Learn More',
    features: [
      {
        title: 'Feature One',
        description: 'Detailed description of the first feature.',
        imgSrc: 'https://via.placeholder.com/400',
      },
      {
        title: 'Feature Two',
        description: 'Detailed description of the second feature.',
        imgSrc: 'https://via.placeholder.com/400',
      },
      {
        title: 'Feature Three',
        description: 'Detailed description of the third feature.',
        imgSrc: 'https://via.placeholder.com/400',
      },
    ],
  },
} satisfies Story;
