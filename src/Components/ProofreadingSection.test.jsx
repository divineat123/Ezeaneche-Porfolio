import { render, screen } from '@testing-library/react';
import ProofreadingSection from './ProofreadingSection';

// Requirements: 6.2, 6.3
describe('ProofreadingSection', () => {
  it('renders "Before" labels with red styling', () => {
    render(<ProofreadingSection />);
    const beforeLabels = screen.getAllByText('Before');
    expect(beforeLabels.length).toBeGreaterThan(0);
    beforeLabels.forEach((label) => {
      expect(label).toHaveClass('text-red-500');
    });
  });

  it('renders "After" labels with green styling', () => {
    render(<ProofreadingSection />);
    const afterLabels = screen.getAllByText('After');
    expect(afterLabels.length).toBeGreaterThan(0);
    afterLabels.forEach((label) => {
      expect(label).toHaveClass('text-green-600');
    });
  });
});
