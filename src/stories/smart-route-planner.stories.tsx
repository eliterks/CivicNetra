import type { Meta, StoryObj } from '@storybook/react';
import { SmartRoutePlanner } from '@/components/navigation/smart-route-planner';

const meta: Meta<typeof SmartRoutePlanner> = {
  title: 'CivicNetra/SmartRoutePlanner',
  component: SmartRoutePlanner,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};

export const WithRoutes: Story = {
  args: {},
  decorators: [
    (Story) => (
      <div className="w-full max-w-6xl">
        <Story />
      </div>
    ),
  ],
};
