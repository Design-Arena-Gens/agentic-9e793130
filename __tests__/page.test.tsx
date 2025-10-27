import { render, screen } from '@testing-library/react';
import Page from '@/app/page';

describe('Metalloenzyme Atlas page', () => {
  it('renders the hero heading and call to action', () => {
    render(<Page />);

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /mapping the catalytic intelligence of metalloenzymes/i
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole('link', {
        name: /explore catalytic strategies/i
      })
    ).toBeInTheDocument();
  });

  it('lists the systems-level orchestration cards', () => {
    render(<Page />);

    expect(screen.getByText(/metal availability networks/i)).toBeInTheDocument();
    expect(screen.getByText(/allosteric gating of catalysis/i)).toBeInTheDocument();
    expect(screen.getByText(/hybrid bioelectronic integration/i)).toBeInTheDocument();
  });
});
