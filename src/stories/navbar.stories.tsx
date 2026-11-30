import { Meta } from '@storybook/nextjs-vite';
import { NavBar } from '../components/navbars/navbar.fixed';

type Story = Meta<typeof NavBar>;

export default {
  component: NavBar,
  title: 'Navbars/NavBar',
} satisfies Story;

export const Default = {
  args: {
    title: 'Application',
    userName: 'User Name',
    userNotifications: 0,
    sidebarComponent: <div>Sidebar Content</div>,
    userMenuComponent: <div>User Menu Content</div>,
    notificationsComponent: <div>Notifications Content</div>,
  },
} satisfies Story;
