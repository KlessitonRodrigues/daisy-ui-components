import { Meta } from '@storybook/nextjs-vite';
import { InnerHTML } from '../components/common/common.container.innerHTML';

type Story = Meta<typeof InnerHTML>;

export default {
  component: InnerHTML,
  title: 'Common/InnerHTML',
} satisfies Story;

export const Default = {
  args: {
    html: '<p>This is <strong>bold</strong> and this is <em>italic</em> text.</p>',
  },
} satisfies Story;
