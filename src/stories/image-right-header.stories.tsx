import { Meta } from '@storybook/nextjs-vite';
import { ImageRightHeader } from '../components/showcase/showcase.image.right.header';

type Story = Meta<typeof ImageRightHeader>;

export default {
  component: ImageRightHeader,
  title: 'Showcase/ImageRightHeader',
} satisfies Story;

export const Default = {
  args: {
    id: 'header',
    imgSrc: 'https://via.placeholder.com/500',
    title: 'Sample Title',
    description: 'Sample description text for the header section.',
    description2: 'Additional info',
    buttonText: 'Learn More',
    button2Text: 'Get Started',
  },
} satisfies Story;
