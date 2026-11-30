import { Meta } from '@storybook/nextjs-vite';
import { Table } from '../components/common/common.table';

type Story = Meta<typeof Table>;

export default {
  component: Table,
  title: 'Common/Table',
} satisfies Story;

export const Default = {
  args: {
    isLoading: false,
    columns: [
      { label: 'Name', key: 'name' },
      { label: 'Role', key: 'role', responsive: 'md' },
      { label: 'Status', key: 'status', render: (item) => <span className="badge badge-success">{item.status}</span> },
    ],
    items: [
      { name: 'John Doe', role: 'Developer', status: 'Active' },
      { name: 'Jane Smith', role: 'Designer', status: 'Inactive' },
      { name: 'Bob Johnson', role: 'Manager', status: 'Active' },
    ],
  },
} satisfies Story;
