import { Meta } from '@storybook/nextjs-vite';
import { TabList } from '../components/common/common.tab.nav';

type Story = Meta<typeof TabList>;

export default {
  component: TabList,
  title: 'Common/TabList',
} satisfies Story;

export const Default = {
  args: {
    items: [
      {
        label: 'Tab 1',
        icon: 'info',
        content: <div>Content for Tab 1</div>,
      },
      {
        label: 'Tab 2',
        icon: 'settings',
        content: <div>Content for Tab 2</div>,
      },
      {
        label: 'Disabled Tab',
        icon: 'lock',
        content: <div>Disabled Content</div>,
        disabled: true,
      },
    ],
    defaultItem: 0,
  },
} satisfies Story;
