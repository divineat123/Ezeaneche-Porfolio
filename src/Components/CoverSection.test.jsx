import { render, screen } from '@testing-library/react';
import CoverSection from './CoverSection';

// Requirements: 1.2, 1.3, 1.4
describe('CoverSection', () => {
  it('renders the portfolio title', () => {
    render(<CoverSection />);
    expect(screen.getByText(/Canva Designer.*Content Writer Portfolio/i)).toBeInTheDocument();
  });

  it('renders the freelancer name', () => {
    render(<CoverSection />);
    expect(screen.getByText(/Ezeaneche Divine/i)).toBeInTheDocument();
  });

  it('renders the tagline', () => {
    render(<CoverSection />);
    expect(screen.getByText(/Creative visuals\. Powerful words\. Real results\./i)).toBeInTheDocument();
  });
});
