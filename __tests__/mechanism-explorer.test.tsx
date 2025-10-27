import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MechanismExplorer } from '@/components/MechanismExplorer';

describe('MechanismExplorer', () => {
  it('filters mechanistic insights by metal center selection', async () => {
    const user = userEvent.setup();
    render(<MechanismExplorer />);

    expect(screen.getByText(/Multi-metal Cooperativity/i)).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: /fe-centered/i }));

    expect(screen.getByText(/Proton-Coupled Electron Transfer Cascades/i)).toBeInTheDocument();
    expect(screen.queryByText(/Multi-metal Cooperativity/i)).not.toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: /show all/i }));

    expect(screen.getByText(/Multi-metal Cooperativity/i)).toBeInTheDocument();
  });
});
