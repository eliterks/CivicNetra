import type { Meta, StoryObj } from '@storybook/react';
import { CitizenReporting } from '@/components/reporting/citizen-reporting';

const meta: Meta<typeof CitizenReporting> = {
  title: 'CivicNetra/CitizenReporting',
  component: CitizenReporting,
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

export const WithReports: Story = {
  args: {},
  decorators: [
    (Story) => (
      <div className="w-full max-w-4xl">
        <Story />
      </div>
    ),
  ],
};
