# Design Document — Canva Designer & Content Writer Portfolio

## Overview

A single-page React application (pure JavaScript/JSX, no TypeScript) that serves as a dual-purpose portfolio for a Canva Designer and Content Writer. The portfolio is visually rich, colourful, and professional — targeting potential freelance clients. It is built with React 19, Vite, and Tailwind CSS v4.

The page is structured as a series of full-width sections, each representing a "page" of the portfolio. A sticky navigation bar at the top allows visitors to jump between sections. All sections are rendered in a single scrollable page.

---

## Architecture

The application follows a simple component-based architecture with no routing (single page). State is minimal and local to the contact form.

```
App.jsx
└── Portfolio.jsx  (main orchestrator, renders all sections in order)
    ├── Navbar.jsx          (sticky navigation bar)
    ├── CoverSection.jsx    (hero / cover page)
    ├── AboutSection.jsx    (about me)
    ├── SocialDesignsSection.jsx  (social media design cards)
    ├── FlyerSection.jsx    (flyer design cards)
    ├── WritingSection.jsx  (content writing samples)
    ├── ProofreadingSection.jsx   (before/after proofreading)
    ├── ServicesSection.jsx (services list)
    └── ContactSection.jsx  (contact info + form)
```

All components are plain `.jsx` files. No TypeScript. No external state management library.

---

## Components and Interfaces

### Navbar
- Renders a sticky top navigation bar with links to each section anchor.
- Links: Cover, About, Designs, Flyers, Writing, Proofreading, Services, Contact.
- Uses `scrollIntoView({ behavior: 'smooth' })` on click for smooth scrolling.
- Styled with a semi-transparent background and a colourful accent border.

### CoverSection
- Full-viewport-height hero section (`min-h-screen`).
- Displays: portfolio title, freelancer name, tagline.
- Background: bold multi-colour gradient (e.g. pink → purple → indigo).
- Decorative floating shapes or blobs using CSS for visual richness.

### AboutSection
- Short bio paragraph.
- Optional profile avatar placeholder (coloured circle with initials).
- Clean white card with subtle shadow.

### SocialDesignsSection
- Renders an array of design card data objects: `{ label, gradient, icon }`.
- Each card is styled as an Instagram-style square post with a gradient background and a bold label.
- Minimum 3 cards. Responsive grid: 1 col mobile → 3 col desktop.

### FlyerSection
- Renders an array of flyer card data objects: `{ label, gradient }`.
- Each card is a tall rectangular card with a gradient and label.
- Minimum 2 cards. Responsive grid: 1 col mobile → 2 col desktop.

### WritingSection
- Renders an array of writing sample objects: `{ type, excerpt }`.
- Each sample is displayed in a card with a type label (badge) and excerpt text.
- Minimum 3 samples.

### ProofreadingSection
- Renders a side-by-side (or stacked on mobile) before/after comparison.
- "Before" card: red-tinted background, red label.
- "After" card: green-tinted background, green label.

### ServicesSection
- Renders an array of service objects: `{ name, description, icon }`.
- Each service is a card with an icon, name, and short description.
- Minimum 4 services. Responsive grid: 1 col mobile → 2 col desktop.

### ContactSection
- Displays: email, WhatsApp number, availability badge.
- Includes a contact form with controlled inputs (React `useState`):
  - Name (text input)
  - Email (email input)
  - Message (textarea)
- On submit: validates all fields are non-empty; shows inline error messages if not.
- On successful submit: shows a success confirmation message and resets the form.

---

## Data Models

All data is defined as static JavaScript arrays/objects within each component or in a shared `data.js` file.

```js
// Social media design card
{ id: Number, label: String, gradient: String }

// Flyer card
{ id: Number, label: String, gradient: String }

// Writing sample
{ id: Number, type: String, excerpt: String }

// Proofreading sample
{ id: Number, before: String, after: String }

// Service
{ id: Number, name: String, description: String, icon: String }

// Contact form state
{ name: String, email: String, message: String }

// Form validation errors state
{ name: String|null, email: String|null, message: String|null }
```

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Social media design cards completeness

*For any* render of the SocialDesignsSection, every design card must have a non-empty label and a gradient CSS class applied, and the total number of cards rendered must be at least 3.

**Validates: Requirements 3.1, 3.2**

---

### Property 2: Flyer cards completeness

*For any* render of the FlyerSection, every flyer card must have a non-empty label and a gradient CSS class applied, and the total number of cards rendered must be at least 2.

**Validates: Requirements 4.1, 4.2**

---

### Property 3: Writing samples completeness

*For any* render of the WritingSection, every writing sample card must have a non-empty type label and a non-empty excerpt, and the total number of samples rendered must be at least 3.

**Validates: Requirements 5.1, 5.2, 5.3**

---

### Property 4: All required services are present and individually rendered

*For any* render of the ServicesSection, the rendered output must contain all four required service names — "Social Media Design", "Flyer Design", "Content Writing", and "Proofreading" — and each must appear in its own distinct card element.

**Validates: Requirements 7.2, 7.3**

---

### Property 5: Contact form fields are all present

*For any* render of the ContactSection, the contact form must contain an input for name, an input for email, and a textarea for message.

**Validates: Requirements 8.5**

---

### Property 6: Contact form rejects empty field submissions

*For any* combination of empty fields in the contact form (name, email, or message left blank), submitting the form must not trigger a success state and must display at least one inline validation error message.

**Validates: Requirements 8.7**

---

## Error Handling

- Contact form validation errors are displayed inline beneath each invalid field.
- No network requests are made (static portfolio); form submission is handled client-side only.
- All data is static and hardcoded — no async operations, no error boundaries needed for data fetching.

---

## Testing Strategy

### Unit Tests (Vitest + React Testing Library)

Unit tests verify specific examples and edge cases:

- Cover section renders title, name, and tagline correctly.
- About section renders bio text.
- Proofreading section renders "Before" with red styling and "After" with green styling.
- Contact section renders email, WhatsApp, and availability message.
- Navbar renders links to all sections.
- Contact form shows success message after valid submission.
- Contact form shows validation errors when submitted with empty fields.

### Property-Based Tests (fast-check + Vitest)

Property-based tests verify universal properties across many generated inputs. Each test runs a minimum of 100 iterations.

**Library:** `fast-check` (npm package `fast-check`)

Each property-based test MUST be tagged with the following comment format:
`// Feature: canva-content-portfolio, Property {N}: {property_text}`

Properties to implement:

| Property | Description | Requirement |
|---|---|---|
| 1 | Social media design cards completeness | 3.1, 3.2 |
| 2 | Flyer cards completeness | 4.1, 4.2 |
| 3 | Writing samples completeness | 5.1, 5.2, 5.3 |
| 4 | All required services present and individually rendered | 7.2, 7.3 |
| 5 | Contact form fields are all present | 8.5 |
| 6 | Contact form rejects empty field submissions | 8.7 |

Both unit tests and property tests are complementary: unit tests catch concrete bugs in specific scenarios, property tests verify general correctness across all valid inputs.
