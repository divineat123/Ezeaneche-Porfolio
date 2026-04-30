# Requirements Document

## Introduction

A dual-purpose portfolio website for a Canva Designer and Content Writer. The portfolio showcases design work (social media posts, flyers), content writing samples, proofreading examples, and services offered. It is built as a single-page React application using pure JavaScript (no TypeScript), styled with Tailwind CSS, and designed to be visually striking, colourful, and professional — targeting potential freelance clients.

## Glossary

- **Portfolio**: The single-page web application showcasing the designer/writer's work and services
- **Cover Page**: The hero/landing section of the portfolio, the first thing visitors see
- **Social Media Design**: Canva-created visuals formatted for Instagram or similar platforms
- **Flyer**: A promotional graphic design piece for events, businesses, or announcements
- **Content Writing Sample**: Example written pieces such as captions, blog intros, or product descriptions
- **Proofreading Sample**: A before/after comparison showing grammar and clarity corrections
- **Services Section**: A list of offered freelance services with clear descriptions
- **Contact Form**: An HTML form allowing visitors to send a message directly from the portfolio
- **Freelancer**: The portfolio owner who is available for hire

---

## Requirements

### Requirement 1 — Cover Page

**User Story:** As a potential client, I want to see a visually impressive cover page, so that I immediately understand who this portfolio belongs to and what they do.

#### Acceptance Criteria

1. THE Portfolio SHALL display a full-viewport-height cover section as the first visible element on page load.
2. WHEN the cover section renders, THE Portfolio SHALL display the title "Canva Designer & Content Writer Portfolio" prominently.
3. WHEN the cover section renders, THE Portfolio SHALL display the freelancer's name clearly beneath the title.
4. WHEN the cover section renders, THE Portfolio SHALL display a short tagline communicating the freelancer's value proposition.
5. THE Portfolio SHALL apply a colourful, visually rich background (gradient or decorative) to the cover section without making it feel cluttered.

---

### Requirement 2 — About Me Section

**User Story:** As a potential client, I want to read a concise about section, so that I can quickly understand the freelancer's skills and specialisations.

#### Acceptance Criteria

1. THE Portfolio SHALL include an "About Me" section below the cover page.
2. WHEN the About Me section renders, THE Portfolio SHALL display a short bio describing the freelancer's specialisations in social media design, flyer design, and content writing.
3. THE Portfolio SHALL style the About Me section with a clean, readable layout distinct from the cover section.

---

### Requirement 3 — Social Media Designs Section

**User Story:** As a potential client, I want to view social media design samples, so that I can evaluate the designer's visual style and quality.

#### Acceptance Criteria

1. THE Portfolio SHALL include a Social Media Designs section displaying a minimum of 3 design samples.
2. WHEN the Social Media Designs section renders, THE Portfolio SHALL present each sample in an Instagram-style card format with a colourful gradient background and a label.
3. THE Portfolio SHALL arrange the design cards in a responsive grid layout that adapts to both mobile and desktop screen sizes.

---

### Requirement 4 — Flyer Samples Section

**User Story:** As a potential client, I want to see flyer design samples, so that I can assess the designer's ability to create promotional materials.

#### Acceptance Criteria

1. THE Portfolio SHALL include a Flyer Samples section displaying a minimum of 2 flyer design cards.
2. WHEN the Flyer Samples section renders, THE Portfolio SHALL display each flyer with a distinct colourful gradient and a descriptive label.
3. THE Portfolio SHALL arrange flyer cards in a responsive grid layout.

---

### Requirement 5 — Content Writing Samples Section

**User Story:** As a potential client, I want to read content writing samples, so that I can judge the writer's tone, clarity, and versatility.

#### Acceptance Criteria

1. THE Portfolio SHALL include a Content Writing Samples section with a minimum of 3 written sample excerpts.
2. WHEN the Content Writing Samples section renders, THE Portfolio SHALL display each sample in a clearly separated, readable card.
3. THE Portfolio SHALL label each writing sample with its type or context (e.g., Instagram caption, blog intro, product description).

---

### Requirement 6 — Proofreading Sample Section

**User Story:** As a potential client, I want to see a before-and-after proofreading example, so that I can understand the freelancer's editing capability.

#### Acceptance Criteria

1. THE Portfolio SHALL include a Proofreading Sample section showing at least one before-and-after comparison.
2. WHEN the Proofreading section renders, THE Portfolio SHALL display the "Before" text with visual styling that indicates errors (e.g., red-tinted background).
3. WHEN the Proofreading section renders, THE Portfolio SHALL display the "After" text with visual styling that indicates correction (e.g., green-tinted background).

---

### Requirement 7 — Services Section

**User Story:** As a potential client, I want to see a clear list of services offered, so that I know exactly what I can hire the freelancer for.

#### Acceptance Criteria

1. THE Portfolio SHALL include a Services section listing all offered services.
2. WHEN the Services section renders, THE Portfolio SHALL display at minimum: Social Media Design, Flyer Design, Content Writing, and Proofreading.
3. THE Portfolio SHALL present each service in a visually distinct card or list item with consistent styling.
4. THE Portfolio SHALL arrange service items in a responsive grid layout.

---

### Requirement 8 — Contact Page / Section

**User Story:** As a potential client, I want to contact the freelancer directly from the portfolio, so that I can inquire about hiring them.

#### Acceptance Criteria

1. THE Portfolio SHALL include a Contact section as the final section of the page.
2. WHEN the Contact section renders, THE Portfolio SHALL display the freelancer's email address.
3. WHEN the Contact section renders, THE Portfolio SHALL display a WhatsApp contact option.
4. WHEN the Contact section renders, THE Portfolio SHALL display a message indicating the freelancer is available for freelance work.
5. THE Portfolio SHALL include a contact form with fields for the visitor's name, email address, and message.
6. WHEN a visitor submits the contact form with all fields filled, THE Portfolio SHALL provide visible feedback confirming the submission.
7. IF a visitor submits the contact form with one or more empty fields, THEN THE Portfolio SHALL prevent submission and display an inline validation message.

---

### Requirement 9 — Visual Design & Navigation

**User Story:** As a visitor, I want the portfolio to feel premium and easy to navigate, so that I have a pleasant browsing experience.

#### Acceptance Criteria

1. THE Portfolio SHALL apply a cohesive, colourful colour palette consistently across all sections.
2. THE Portfolio SHALL include a sticky navigation bar that allows visitors to jump to any section.
3. WHEN a navigation link is clicked, THE Portfolio SHALL smoothly scroll to the corresponding section.
4. THE Portfolio SHALL be fully responsive and render correctly on mobile, tablet, and desktop screen sizes.
5. THE Portfolio SHALL be implemented in pure JavaScript (JSX) with no TypeScript.
