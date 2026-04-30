import { render, screen, fireEvent } from '@testing-library/react';
import ContactSection from './ContactSection';

// Requirements: 8.2, 8.3, 8.4, 8.6, 8.7
describe('ContactSection', () => {
  it('renders the email address', () => {
    render(<ContactSection />);
    expect(screen.getByText(/hello@example\.com/i)).toBeInTheDocument();
  });

  it('renders the WhatsApp contact option', () => {
    render(<ContactSection />);
    expect(screen.getByText(/WhatsApp/i)).toBeInTheDocument();
  });

  it('renders the availability message', () => {
    render(<ContactSection />);
    const matches = screen.getAllByText(/available for freelance work/i);
    expect(matches.length).toBeGreaterThan(0);
  });

  it('shows success message after valid form submission', () => {
    render(<ContactSection />);
    fireEvent.change(screen.getByLabelText(/name/i), { target: { value: 'Jane Doe' } });
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'jane@example.com' } });
    fireEvent.change(screen.getByLabelText(/message/i), { target: { value: 'Hello!' } });
    fireEvent.click(screen.getByRole('button', { name: /send message/i }));
    expect(screen.getByText(/message sent successfully/i)).toBeInTheDocument();
  });

  it('shows validation errors when form is submitted with all fields empty', () => {
    render(<ContactSection />);
    fireEvent.click(screen.getByRole('button', { name: /send message/i }));
    expect(screen.getByText(/name is required/i)).toBeInTheDocument();
    expect(screen.getByText(/email is required/i)).toBeInTheDocument();
    expect(screen.getByText(/message is required/i)).toBeInTheDocument();
  });
});
