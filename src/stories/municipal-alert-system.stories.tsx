import type { Meta, StoryObj } from '@storybook/react';
import { MunicipalAlertSystem } from '@/components/municipal/alert-system';

const meta: Meta<typeof MunicipalAlertSystem> = {
  title: 'CivicNetra/MunicipalAlertSystem',
  component: MunicipalAlertSystem,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};

export const WithActiveAlerts: Story = {
  args: {},
  decorators: [
    (Story) => (
      <div className="w-full">
        <Story />
      </div>
    ),
  ],
};
