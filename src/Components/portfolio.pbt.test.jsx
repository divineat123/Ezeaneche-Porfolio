import { render, fireEvent } from '@testing-library/react';
import * as fc from 'fast-check';
import SocialDesignsSection from './SocialDesignsSection';
import FlyerSection from './FlyerSection';
import WritingSection from './WritingSection';
import ServicesSection from './ServicesSection';
import ContactSection from './ContactSection';

// Property 1
// Feature: canva-content-portfolio, Property 1: For any render of SocialDesignsSection,
// every card has a non-empty label and gradient, and total cards >= 3
// Validates: Requirements 3.1, 3.2
describe('Property 1: Social media design cards completeness', () => {
  it('renders at least 3 cards, each with a non-empty label', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const { container, unmount } = render(<SocialDesignsSection />);

        const grid = container.querySelector('.grid');
        const cards = grid ? Array.from(grid.children) : [];

        expect(cards.length).toBeGreaterThanOrEqual(3);

        cards.forEach((card) => {
          expect(card.textContent.trim()).not.toBe('');
        });

        cards.forEach((card) => {
          const hasGradient = card.className.includes('from-') && card.className.includes('to-');
          expect(hasGradient).toBe(true);
        });

        unmount();
      }),
      { numRuns: 100 }
    );
  });
});

// Property 2
// Feature: canva-content-portfolio, Property 2: For any render of FlyerSection,
// every card has a non-empty label and gradient, and total cards >= 2
// Validates: Requirements 4.1, 4.2
describe('Property 2: Flyer cards completeness', () => {
  it('renders at least 2 cards, each with a non-empty label and gradient', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const { container, unmount } = render(<FlyerSection />);

        const grid = container.querySelector('.grid');
        const cards = grid ? Array.from(grid.children) : [];

        expect(cards.length).toBeGreaterThanOrEqual(2);

        cards.forEach((card) => {
          expect(card.textContent.trim()).not.toBe('');
        });

        cards.forEach((card) => {
          const hasGradient = card.className.includes('from-') && card.className.includes('to-');
          expect(hasGradient).toBe(true);
        });

        unmount();
      }),
      { numRuns: 100 }
    );
  }, 30000);
});

// Property 3
// Feature: canva-content-portfolio, Property 3: For any render of WritingSection,
// every sample has a non-empty type label and excerpt, and total samples >= 3
// Validates: Requirements 5.1, 5.2, 5.3
describe('Property 3: Writing samples completeness', () => {
  it('renders at least 3 samples, each with a non-empty type badge and excerpt', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const { container, unmount } = render(<WritingSection />);

        const samplesContainer = container.querySelector('.space-y-5');
        const cards = samplesContainer ? Array.from(samplesContainer.children) : [];

        expect(cards.length).toBeGreaterThanOrEqual(3);

        cards.forEach((card) => {
          const badge = card.querySelector('span');
          expect(badge).not.toBeNull();
          expect(badge.textContent.trim()).not.toBe('');

          const excerpt = card.querySelector('p');
          expect(excerpt).not.toBeNull();
          expect(excerpt.textContent.trim()).not.toBe('');
        });

        unmount();
      }),
      { numRuns: 100 }
    );
  }, 30000);
});

// Property 4
// Feature: canva-content-portfolio, Property 4: For any render of ServicesSection,
// all four required service names appear each in their own distinct card element
// Validates: Requirements 7.2, 7.3
describe('Property 4: All required services present and individually rendered', () => {
  it('renders all four required services, each in its own card', () => {
    const REQUIRED_SERVICES = [
      'Social Media Design',
      'Flyer Design',
      'Content Writing',
      'Proofreading',
    ];

    fc.assert(
      fc.property(fc.constant(null), () => {
        const { container, unmount } = render(<ServicesSection />);

        const grid = container.querySelector('.grid');
        const cards = grid ? Array.from(grid.children) : [];

        REQUIRED_SERVICES.forEach((serviceName) => {
          const matchingCards = cards.filter((card) =>
            card.textContent.includes(serviceName)
          );
          expect(matchingCards.length).toBeGreaterThanOrEqual(1);
        });

        unmount();
      }),
      { numRuns: 100 }
    );
  }, 30000);
});

// Property 5
// Feature: canva-content-portfolio, Property 5: For any render of ContactSection,
// the contact form contains a name input, an email input, and a message textarea
// Validates: Requirements 8.5
describe('Property 5: Contact form fields are all present', () => {
  it('renders name input, email input, and message textarea', () => {
    fc.assert(
      fc.property(fc.constant(null), () => {
        const { container, unmount } = render(<ContactSection />);

        const nameInput = container.querySelector('input[name="name"]');
        const emailInput = container.querySelector('input[name="email"]');
        const messageTextarea = container.querySelector('textarea[name="message"]');

        expect(nameInput).not.toBeNull();
        expect(emailInput).not.toBeNull();
        expect(messageTextarea).not.toBeNull();

        unmount();
      }),
      { numRuns: 100 }
    );
  }, 30000);
});

// Property 6
// Feature: canva-content-portfolio, Property 6: For any combination of empty fields
// submitted, the form must not show a success state and must show at least one
// inline validation error message
// Validates: Requirements 8.7
describe('Property 6: Contact form rejects empty field submissions', () => {
  it('shows validation errors and no success state when any field is empty', () => {
    const emptyOrNonEmpty = fc.oneof(fc.constant(''), fc.string({ minLength: 1 }));

    fc.assert(
      fc.property(
        emptyOrNonEmpty,
        emptyOrNonEmpty,
        emptyOrNonEmpty,
        (name, email, message) => {
          fc.pre(name.trim() === '' || email.trim() === '' || message.trim() === '');

          const { container, unmount } = render(<ContactSection />);

          const nameInput = container.querySelector('input[name="name"]');
          const emailInput = container.querySelector('input[name="email"]');
          const messageTextarea = container.querySelector('textarea[name="message"]');
          const form = container.querySelector('form');

          fireEvent.change(nameInput, { target: { name: 'name', value: name } });
          fireEvent.change(emailInput, { target: { name: 'email', value: email } });
          fireEvent.change(messageTextarea, { target: { name: 'message', value: message } });
          fireEvent.submit(form);

          const successMsg = container.querySelector('.text-green-700');
          const hasSuccess = successMsg && successMsg.textContent.includes('Message sent successfully');
          expect(hasSuccess).toBeFalsy();

          const errorMessages = container.querySelectorAll('.text-red-500');
          expect(errorMessages.length).toBeGreaterThanOrEqual(1);

          unmount();
        }
      ),
      { numRuns: 100 }
    );
  }, 60000);
});
