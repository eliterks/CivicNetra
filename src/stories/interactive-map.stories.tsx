import type { Meta, StoryObj } from '@storybook/react';
import { InteractiveMap } from '@/components/map/interactive-map';

const meta: Meta<typeof InteractiveMap> = {
  title: 'CivicNetra/InteractiveMap',
  component: InteractiveMap,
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

export const WithSelectedPothole: Story = {
  args: {},
  play: async ({ canvasElement }) => {
    // This would simulate clicking on a pothole marker
    // In a real implementation, you'd interact with the map
  },
};
