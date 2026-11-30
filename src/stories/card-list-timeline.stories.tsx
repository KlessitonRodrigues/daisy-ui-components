import { Meta } from '@storybook/nextjs-vite';
import { CardListTimeline } from '../components/showcase/showcase.card.timeline';

type Story = Meta<typeof CardListTimeline>;

export default {
  component: CardListTimeline,
  title: 'Showcase/CardListTimeline',
} satisfies Story;

export const Default = {
  args: {
    items: [
      {
        title: 'Event One',
        description: 'Detailed description of the first event in the timeline.',
        imageSrc: 'https://via.placeholder.com/300',
      },
      {
        title: 'Event Two',
        description: 'Detailed description of the second event in the timeline.',
        imageSrc: 'https://via.placeholder.com/300',
      },
      {
        title: 'Event Three',
        description: 'Detailed description of the third event in the timeline.',
        imageSrc: 'https://via.placeholder.com/300',
      },
    ],
  },
} satisfies Story;
