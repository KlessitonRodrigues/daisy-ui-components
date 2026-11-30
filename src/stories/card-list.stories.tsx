import { Meta } from '@storybook/nextjs-vite';
import { CardListSection } from '../components/showcase/showcase.card.list';

type Story = Meta<typeof CardListSection>;

export default {
  component: CardListSection,
  title: 'Showcase/CardListSection',
} satisfies Story;

export const Default = {
  args: {
    id: 'features-list',
    title: 'Our Core Features',
    buttonText: 'Get Started',
    features: [
      {
        title: 'Fast Performance',
        description: 'Experience blazing fast speeds with our optimized infrastructure.',
      },
      {
        title: 'Secure by Default',
        description: 'Your data is protected with industry-leading encryption.',
      },
      {
        title: 'Easy Integration',
        description: 'Connect your existing tools in just a few clicks.',
      },
    ],
  },
} satisfies Story;
