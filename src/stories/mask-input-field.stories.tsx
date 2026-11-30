import { Meta } from '@storybook/nextjs-vite';
import { MaskInputField } from '../components/common/common.input.mask';

type Story = Meta<typeof MaskInputField>;

export default {
  component: MaskInputField,
  title: 'Common/MaskInputField',
} satisfies Story;

export const Default = {
  args: {
    mask: '(xx) xxxxx-xxxx',
    placeholder: '(00) 00000-0000',
    label: 'Phone Number',
  },
} satisfies Story;
