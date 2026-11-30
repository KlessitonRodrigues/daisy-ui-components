import { Meta } from '@storybook/nextjs-vite';
import { NotificationList } from '../components/common/common.notification';

type Story = Meta<typeof NotificationList>;

export default {
  component: NotificationList,
  title: 'Common/NotificationList',
} satisfies Story;

export const Default = {
  args: {
    title: 'Notifications',
    notifications: [
      { id: '1', message: 'You have a new message from Alice' },
      { id: '2', message: 'Your order has been shipped' },
      { id: '3', message: 'Security alert: new login detected' },
    ],
    onRemove: () => console.log('Remove all notifications'),
  },
} satisfies Story;

export const Empty = {
  args: {
    title: 'Notifications',
    notifications: [],
    noNotificationsMessage: 'All caught up!',
  },
} satisfies Story;
