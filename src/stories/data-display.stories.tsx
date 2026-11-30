import { Meta } from '@storybook/nextjs-vite';
import { DataDisplay } from '../components/common/common.display.data';

type Story = Meta<typeof DataDisplay>;

export default {
  component: DataDisplay,
  title: 'Common/DataDisplay',
} satisfies Story;

export const Default = {
  args: {
    label: 'Username',
    value: 'johndoe_99',
    direction: 'column',
    labelSize: 'sm',
  },
} satisfies Story;

export const Horizontal = {
  args: {
    label: 'Status',
    value: 'Active',
    direction: 'row',
    labelWidth: '100px',
  },
} satisfies Story;
