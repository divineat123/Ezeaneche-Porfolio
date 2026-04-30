import { render, screen } from '@testing-library/react';
import Navbar from './Navbar';

// Requirements: 9.2
describe('Navbar', () => {
  it('renders all 8 navigation links', () => {
    render(<Navbar />);
    const expectedLabels = ['Cover', 'About', 'Designs', 'Flyers', 'Writing', 'Proofreading', 'Services', 'Contact'];
    expectedLabels.forEach((label) => {
      expect(screen.getByText(label)).toBeInTheDocument();
    });
  });
});
