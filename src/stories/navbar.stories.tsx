import type { Meta } from '@storybook/nextjs-vite';

import { Row } from '../components/common/common.container.flex';
import { Icons } from '../components/common/common.icon';
import { Text } from '../components/common/common.text';
import { Navbar } from '../components/navbars/navbar';
import { UserInitials } from '../components/users/user.avatar';

type Story = Meta<typeof Navbar>;

export default {
  component: Navbar,
  title: 'Navbars/Navbar',
} satisfies Story;

export const Default = {
  args: {
    className: 'text-blue',
    leftComponent: (
      <Row gap={4}>
        <Icons iconType="menu" iconSize="1.4rem" />
        <Text bold size="lg">
          Navbar
        </Text>
      </Row>
    ),
    centerComponent: (
      <Row flexX="center" gap={4}>
        <Text size="md">Navbar</Text>
        <Text size="md">Navbar</Text>
        <Text size="md">Navbar</Text>
      </Row>
    ),
    rightComponent: <UserInitials name="Joe Due" />,
  },
} satisfies Story;
