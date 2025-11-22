# Task Breakdown: Landing Page Redesign for HuesoLoko

## Overview
Total Tasks: 36

This task breakdown covers the complete redesign of the HuesoLoko landing page following the vibrant orange gradient aesthetic from the "Snacks of Substance" mockups. The implementation follows a mobile-first approach using custom CSS (no Tailwind) with Framer Motion animations.

## Task List

### Design System Foundation

#### Task Group 1: CSS Design System Updates
**Dependencies:** None

- [x] 1.0 Complete design system foundation
  - [x] 1.1 Write 3-5 focused tests for design system CSS variables
    - Test that CSS custom properties render correctly
    - Test color contrast accessibility for primary combinations
    - Test responsive typography scaling with clamp()
  - [x] 1.2 Update color palette in `/src/styles/index.css`
    - Primary: `--color-primary: #FF6B35`, `--color-primary-end: #F7931E`
    - Cream: `--color-cream: #FFF8F0`
    - Charcoal: `--color-charcoal: #2D2A26`
    - Accent yellow: `--color-accent-yellow: #FFD23F`
    - Accent blue: `--color-accent-blue: #4FC3F7`
    - Accent green: `--color-accent-green: #7CB342`
    - Add gradient variables: `--gradient-hero: linear-gradient(135deg, #FF6B35 0%, #F7931E 100%)`
    - Add gradient button: `--gradient-button: linear-gradient(135deg, #FF6B35 0%, #F7931E 100%)`
  - [x] 1.3 Update typography system
    - Add Google Fonts import for Baloo 2 and Nunito
    - `--font-heading: 'Baloo 2', cursive` (weights: 600, 700, 800)
    - `--font-body: 'Nunito', sans-serif` (weights: 400, 600, 700)
    - Update heading styles to use Baloo 2
    - Update body text to use Nunito
  - [x] 1.4 Update border radius scale
    - `--radius-sm: 12px`
    - `--radius-md: 24px`
    - `--radius-lg: 40px`
    - `--radius-pill: 100px`
  - [x] 1.5 Add hard shadow utilities
    - `--shadow-hard: 4px 4px 0px var(--color-charcoal)`
    - `--shadow-hover: 6px 6px 0px var(--color-charcoal)`
    - Add button hover/active transform utilities
  - [x] 1.6 Ensure design system tests pass
    - Run ONLY the 3-5 tests written in 1.1
    - Verify CSS variables are applied correctly

**Acceptance Criteria:**
- All color, typography, and spacing variables updated
- Google Fonts loading correctly
- Hard shadow style applied consistently
- Design system tests pass

---

### Navbar Component

#### Task Group 2: Navbar Redesign
**Dependencies:** Task Group 1

- [x] 2.0 Complete Navbar component redesign
  - [x] 2.1 Write 3-4 focused tests for Navbar functionality
    - Test navbar renders with all navigation links
    - Test sticky behavior (class change on scroll)
    - Test mobile hamburger menu visibility at breakpoint
    - Test cart badge displays count
  - [x] 2.2 Update Navbar structure in `/src/components/landing/Navbar.jsx`
    - Wrap content in pill-shaped container with cream background
    - Add subtle border: `1px solid rgba(0, 0, 0, 0.08)`
    - Position: nav links left (TIENDA, NOSOTROS, PREGUNTAS)
    - Logo centered (absolute positioning)
    - Cart icon + search icon on right
  - [x] 2.3 Implement sticky scroll behavior
    - Initial: transparent background
    - On scroll (>50px): cream background with shadow
    - Add smooth transition for background change
    - Use useState + useEffect for scroll detection
  - [x] 2.4 Add dark orange accent line below navbar
    - Thin border-bottom: `2px solid var(--color-primary)`
    - Visible on scroll state only
  - [x] 2.5 Implement mobile hamburger menu
    - Show hamburger icon below 768px
    - Hide nav links on mobile
    - Keep logo and cart visible
    - Add mobile menu drawer (slide-in from right)
  - [x] 2.6 Ensure Navbar tests pass
    - Run ONLY the 3-4 tests written in 2.1

**Acceptance Criteria:**
- Pill-shaped container with cream background
- Sticky positioning works correctly
- Mobile menu functional
- Navbar tests pass

---

### Hero Section

#### Task Group 3: Hero Section Redesign
**Dependencies:** Task Groups 1, 2

- [x] 3.0 Complete Hero section redesign
  - [x] 3.1 Write 4-5 focused tests for Hero section
    - Test hero renders with headline and subtitle
    - Test CTA button is present and clickable
    - Test 3 product images render with CircleOutline
    - Test feature badges bar renders all 4 badges
    - Test responsive layout switches at 768px breakpoint
  - [x] 3.2 Update Hero background in `/src/components/landing/Hero.jsx`
    - Full-width orange gradient: `var(--gradient-hero)`
    - Add more Squiggle/Zigzag doodles at varied positions
    - Set doodles to `rgba(255, 255, 255, 0.15)` opacity
  - [x] 3.3 Style cream content card
    - Background: `var(--color-cream)`
    - Border-radius: `var(--radius-lg)` (40px)
    - Padding: 3rem mobile, 4rem tablet+
    - Subtle shadow: `0 20px 50px rgba(0, 0, 0, 0.1)`
  - [x] 3.4 Update left side content
    - Headline: "Premios naturales. horneados con amor."
    - Alternate text colors: charcoal/primary
    - Typography: Baloo 2, 800 weight
    - Subtitle with Nunito font
    - CTA button with gradient fill, pill shape, hard shadow
  - [x] 3.5 Update right side product images
    - 3 ProductPlaceholder images with CircleOutline
    - Colors: orange, blue, yellow outlines
    - Overlapping layout with z-index stacking
    - Add surrounding doodle decorations
  - [x] 3.6 Style feature badges bar
    - 4 badges: "Ahumado Tradicional", "100% Natural", "Hecho en Familia", "Sin Conservadores"
    - Emoji icons + text labels
    - Vertical dividers between badges
    - Horizontal scroll on mobile
    - Hide text labels on small mobile (<480px), show icons only
  - [x] 3.7 Implement responsive layout
    - Mobile: stacked layout (text above, images below)
    - Tablet+ (768px): side-by-side layout
    - Adjust image sizes for mobile
  - [x] 3.8 Ensure Hero tests pass
    - Run ONLY the 4-5 tests written in 3.1

**Acceptance Criteria:**
- Orange gradient background displays correctly
- Cream card with proper border-radius
- Product images with colored circle outlines
- Feature badges bar scrollable on mobile
- Responsive layout works at breakpoints
- Hero tests pass

---

### Product Grid Section

#### Task Group 4: Product Grid Redesign
**Dependencies:** Task Groups 1, 3

- [x] 4.0 Complete Product Grid section redesign
  - [x] 4.1 Write 3-4 focused tests for Product Grid
    - Test 3 product cards render with correct names/prices
    - Test staggered scroll animation triggers on viewport entry
    - Test grid layout changes at responsive breakpoints
    - Test product button hover states
  - [x] 4.2 Update section styling in `/src/components/landing/ProductGrid.jsx`
    - Section title: "Nuestros Favoritos" with primary color accent
    - Background: `var(--color-cream)` or white
    - Typography: Baloo 2 for title
  - [x] 4.3 Style product cards
    - White background: `var(--color-white)`
    - Border-radius: `var(--radius-md)` (24px)
    - Soft shadow: `0 10px 30px rgba(0, 0, 0, 0.08)`
    - Hover: elevated shadow `0 20px 50px rgba(0, 0, 0, 0.12)`
  - [x] 4.4 Update product image display
    - Center image with CircleOutline decoration
    - Colors: orange (Hueso), blue (Higado), yellow (Mix)
    - Size: 200px on desktop, scale down on mobile
  - [x] 4.5 Style product info and CTA button
    - Product name: Baloo 2, 800 weight
    - Description: Nunito, regular weight, charcoal color
    - Button: gradient fill, pill shape, hard shadow
    - Price integrated into button text
  - [x] 4.6 Implement staggered Framer Motion animations
    - Cards animate on scroll into viewport
    - Stagger delay: 0.1s between cards
    - Animation: fade up (opacity 0 to 1, y 20 to 0)
    - Use `viewport={{ once: true }}`
  - [x] 4.7 Implement responsive grid
    - Mobile: 1 column
    - Tablet (768px): 2 columns
    - Desktop (1024px): 3 columns
    - Gap: `var(--spacing-lg)`
  - [x] 4.8 Ensure Product Grid tests pass
    - Run ONLY the 3-4 tests written in 4.1

**Acceptance Criteria:**
- 3 product cards with proper styling
- CircleOutline decorations on images
- Staggered scroll animations work
- Responsive grid layout works
- Product Grid tests pass

---

### Story Section

#### Task Group 5: Story Section Redesign
**Dependencies:** Task Groups 1, 4

- [x] 5.0 Complete Story section redesign
  - [x] 5.1 Write 3-4 focused tests for Story section
    - Test section renders with headline and body copy
    - Test diagonal clip-path is applied
    - Test CTA button with white inverted style
    - Test background doodles render at low opacity
  - [x] 5.2 Update section background in `/src/components/landing/Story.jsx`
    - Solid orange background: `#D95D39`
    - Apply diagonal clip-path: `polygon(0 5%, 100% 0, 100% 95%, 0 100%)`
    - Add margin-top to account for clip overlap
  - [x] 5.3 Add white doodle elements
    - Squiggle components at `rgba(255, 255, 255, 0.15)` opacity
    - Position doodles at corners and edges
    - Set pointer-events: none
  - [x] 5.4 Update content styling
    - Fire icon badge with circular background
    - Headline: "Que nos hace Lokos?" with Baloo 2
    - Body copy: Nunito, white text
    - Content centered, max-width 700px
  - [x] 5.5 Style white inverted CTA button
    - Background: white
    - Text color: `#D95D39` (section orange)
    - Pill shape with hard shadow
    - Hover: translate -2px/-2px, larger shadow
  - [x] 5.6 Implement responsive adjustments
    - Reduce padding on mobile
    - Scale typography with clamp()
    - Adjust clip-path angle on mobile if needed
  - [x] 5.7 Ensure Story tests pass
    - Run ONLY the 3-4 tests written in 5.1

**Acceptance Criteria:**
- Solid orange background with diagonal edges
- White doodle decorations visible
- Fire icon badge styled correctly
- White inverted button works
- Story tests pass

---

### Footer Section

#### Task Group 6: Footer Redesign
**Dependencies:** Task Groups 1, 5

- [x] 6.0 Complete Footer section redesign
  - [x] 6.1 Write 2-3 focused tests for Footer
    - Test footer renders with tagline text
    - Test 3 social media icons are present and have accessible titles
    - Test social links have minimum 44x44px touch target
  - [x] 6.2 Update footer styling in `/src/components/landing/Footer.jsx`
    - Background: `var(--color-charcoal)` (#2D2A26)
    - White text color
    - Centered content layout
  - [x] 6.3 Style social media icons
    - Icons: Instagram, Facebook, WhatsApp
    - Circular buttons: 44x44px minimum (accessibility)
    - Background: `rgba(255, 255, 255, 0.1)`
    - Hover: `var(--color-primary)` background
    - Add hover translate-y animation
  - [x] 6.4 Add tagline
    - Text: "Hecho con amor y barro en Cochabamba"
    - Nunito font, 0.95rem, slightly transparent
    - Centered below social icons
  - [x] 6.5 Ensure Footer tests pass
    - Run ONLY the 2-3 tests written in 6.1

**Acceptance Criteria:**
- Dark charcoal background
- Social icons with proper touch targets
- Hover states work correctly
- Tagline displays
- Footer tests pass

---

### Integration & Polish

#### Task Group 7: Integration, Animations & Final Polish
**Dependencies:** Task Groups 1-6

- [x] 7.0 Complete integration and polish
  - [x] 7.1 Write 4-6 focused integration tests
    - Test full page renders all sections in order
    - Test scroll-based animations trigger correctly
    - Test responsive breakpoints apply across all sections
    - Test keyboard navigation through interactive elements
    - Test color contrast meets accessibility standards
  - [x] 7.2 Update LandingPage orchestration in `/src/components/landing/LandingPage.jsx`
    - Verify section order: Navbar, Hero, ProductGrid, Story, Footer
    - Add smooth scroll behavior to html/body
    - Ensure proper spacing between sections
  - [x] 7.3 Refine Framer Motion animations
    - Consistent easing across all sections
    - Ensure animations respect reduced-motion preference
    - Add stagger delays where appropriate
    - Test animation performance on mobile
  - [ ] 7.4 Cross-browser testing checklist
    - Test in Chrome, Firefox, Safari
    - Verify CSS custom properties work
    - Check clip-path support in Story section
    - Test gradient rendering
  - [ ] 7.5 Mobile responsiveness final pass
    - Test at 320px, 375px, 414px (common mobile widths)
    - Test at 768px tablet breakpoint
    - Test at 1024px desktop breakpoint
    - Verify touch targets are minimum 44x44px
  - [x] 7.6 Accessibility final review
    - Verify semantic HTML structure
    - Check heading hierarchy (h1, h2, h3)
    - Test keyboard navigation
    - Verify focus indicators visible
    - Check aria-hidden on decorative elements
  - [ ] 7.7 Ensure integration tests pass
    - Run ALL feature tests from groups 1-7

**Acceptance Criteria:**
- All sections integrate smoothly
- Animations consistent and performant
- Responsive design works at all breakpoints
- Accessibility requirements met
- All integration tests pass

---

### Testing & Quality Assurance

#### Task Group 8: Test Review & Gap Analysis
**Dependencies:** Task Groups 1-7

- [ ] 8.0 Review existing tests and fill critical gaps
  - [ ] 8.1 Review tests from Task Groups 1-7
    - Review 3-5 tests from design system (Task 1.1)
    - Review 3-4 tests from Navbar (Task 2.1)
    - Review 4-5 tests from Hero (Task 3.1)
    - Review 3-4 tests from Product Grid (Task 4.1)
    - Review 3-4 tests from Story (Task 5.1)
    - Review 2-3 tests from Footer (Task 6.1)
    - Review 4-6 tests from integration (Task 7.1)
    - Total existing tests: approximately 22-31 tests
  - [ ] 8.2 Analyze test coverage gaps for landing page feature
    - Identify critical user workflows lacking coverage
    - Focus on end-to-end user journeys
    - Prioritize responsive behavior and animations
    - Check accessibility test coverage
  - [ ] 8.3 Write up to 8 additional strategic tests if needed
    - Focus on integration points between sections
    - Add tests for edge cases in responsive behavior
    - Verify animation sequences complete correctly
    - Test scroll-based interactions
  - [ ] 8.4 Run complete feature test suite
    - Run ALL tests from groups 1-7 plus any additions
    - Verify all tests pass
    - Document any known issues

**Acceptance Criteria:**
- All feature tests reviewed
- Critical gaps identified and addressed
- Maximum 8 additional tests added
- Complete test suite passes
- Testing focused on landing page feature only

---

## Execution Order

Recommended implementation sequence:

1. **Design System Foundation (Task Group 1)** - Must be completed first as all other components depend on CSS variables
2. **Navbar Component (Task Group 2)** - Can start after design system
3. **Hero Section (Task Group 3)** - Depends on design system and Navbar for visual consistency
4. **Product Grid Section (Task Group 4)** - Depends on design system
5. **Story Section (Task Group 5)** - Depends on design system
6. **Footer Section (Task Group 6)** - Depends on design system
7. **Integration & Polish (Task Group 7)** - After all sections complete
8. **Test Review & Gap Analysis (Task Group 8)** - Final validation

## File Reference

| File Path | Task Groups |
|-----------|-------------|
| `/src/styles/index.css` | 1 |
| `/src/components/landing/Navbar.jsx` | 2 |
| `/src/components/landing/Hero.jsx` | 3 |
| `/src/components/landing/ProductGrid.jsx` | 4 |
| `/src/components/landing/Story.jsx` | 5 |
| `/src/components/landing/Footer.jsx` | 6 |
| `/src/components/landing/LandingPage.jsx` | 7 |
| `/src/components/decorations/Doodles.jsx` | 3, 5 (leverage existing) |
| `/src/components/decorations/CircleOutline.jsx` | 3, 4 (leverage existing) |
| `/src/components/landing/ProductPlaceholder.jsx` | 3, 4 (leverage existing) |

## Visual References

- `planning/visuals/original-e4af4e901efa07d6f84dddd7d6991118.webp` - Hero layout reference
- `planning/visuals/original-394c03419b7ad6a2b82276805b9b09af.webp` - Product detail patterns (future reference)
- `planning/visuals/original-069d5c368b345fa8fc0bb4a520b60073.webp` - Product card variations and testimonials
