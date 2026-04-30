# Implementation Plan

- [x] 1. Split Portfolio into individual section components





  - Create `src/Components/Navbar.jsx` with sticky nav and smooth-scroll links to all 8 sections
  - Create `src/Components/CoverSection.jsx` with full-viewport-height hero, title, freelancer name, tagline, and colourful gradient background
  - Create `src/Components/AboutSection.jsx` with bio text and clean card layout
  - Create `src/Components/SocialDesignsSection.jsx` rendering at least 3 Instagram-style gradient cards from a data array
  - Create `src/Components/FlyerSection.jsx` rendering at least 2 flyer gradient cards from a data array
  - Create `src/Components/WritingSection.jsx` rendering at least 3 writing sample cards each with a type badge and excerpt
  - Create `src/Components/ProofreadingSection.jsx` with side-by-side before (red-tinted) and after (green-tinted) cards
  - Create `src/Components/ServicesSection.jsx` rendering all 4 required services in a responsive grid
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 2.1, 2.2, 2.3, 3.1, 3.2, 3.3, 4.1, 4.2, 4.3, 5.1, 5.2, 5.3, 6.1, 6.2, 6.3, 7.1, 7.2, 7.3, 7.4, 9.1, 9.2, 9.3, 9.4_

- [x] 2. Implement ContactSection with controlled form and validation





  - Create `src/Components/ContactSection.jsx` with email, WhatsApp, and availability badge
  - Add controlled React `useState` inputs for name, email, and message
  - On submit: validate all fields are non-empty; display inline error messages per field if invalid
  - On valid submit: show success confirmation message and reset the form
  - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7_

- [x] 3. Wire all components into Portfolio.jsx





  - Replace the current monolithic `Portfolio.jsx` with imports of all section components
  - Assign `id` anchors to each section so Navbar links scroll correctly
  - Verify the full page renders end-to-end with all sections visible
  - _Requirements: 9.2, 9.3_

- [x] 4. Set up testing framework





  - Install `vitest`, `@vitest/coverage-v8`, `jsdom`, `@testing-library/react`, `@testing-library/jest-dom`, and `fast-check` as dev dependencies
  - Add `test` script to `package.json` (`vitest --run`)
  - Configure `vite.config.js` with vitest `environment: 'jsdom'` and `setupFiles`
  - Create `src/test-setup.js` importing `@testing-library/jest-dom`
  - _Requirements: 9.5_

- [x] 5. Write unit tests for section components





  - [x] 5.1 Unit tests for CoverSection





















    - Verify title, freelancer name, and tagline are rendered
    - _Requirements: 1.2, 1.3, 1.4_
  - [x] 5.2 Unit tests for Navbar





    - Verify all 8 navigation links are rendered
    - _Requirements: 9.2_
  - [x] 5.3 Unit tests for ProofreadingSection











    - Verify "Before" card has red styling and "After" card has green styling
    - _Requirements: 6.2, 6.3_
  - [x] 5.4 Unit tests for ContactSection






    - Verify email, WhatsApp, and availability message are rendered
    - Verify success message appears after valid form submission
    - Verify validation errors appear when form is submitted with empty fields
    - _Requirements: 8.2, 8.3, 8.4, 8.6, 8.7_

- [ ] 6. Write property-based tests














  - [ ] 6.1 Property 1 — Social media design cards completeness














    - **Property 1: For any render of SocialDesignsSection, every card has a non-empty label and gradient, and total cards ≥ 3**
    - **Validates: Requirements 3.1, 3.2**
  - [ ]* 6.2 Property 2 — Flyer cards completeness
    - **Property 2: For any render of FlyerSection, every card has a non-empty label and gradient, and total cards ≥ 2**
    - **Validates: Requirements 4.1, 4.2**
  - [ ]* 6.3 Property 3 — Writing samples completeness
    - **Property 3: For any render of WritingSection, every sample has a non-empty type label and excerpt, and total samples ≥ 3**
    - **Validates: Requirements 5.1, 5.2, 5.3**
  - [ ]* 6.4 Property 4 — All required services present
    - **Property 4: For any render of ServicesSection, all four required service names appear each in their own card**
    - **Validates: Requirements 7.2, 7.3**
  - [ ]* 6.5 Property 5 — Contact form fields present
    - **Property 5: For any render of ContactSection, the form contains a name input, email input, and message textarea**
    - **Validates: Requirements 8.5**
  - [ ]* 6.6 Property 6 — Contact form rejects empty field submissions
    - **Property 6: For any combination of empty fields submitted, the form must not show a success state and must show at least one inline validation error**
    - **Validates: Requirements 8.7**

- [ ] 7. Final Checkpoint
  - Ensure all tests pass, ask the user if questions arise.
