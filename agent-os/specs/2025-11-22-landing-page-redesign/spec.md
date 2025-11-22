# Specification: Landing Page Redesign for HuesoLoko

## Goal

Redesign and polish the HuesoLoko landing page to create a modern, playful, and deployment-ready website that reflects the brand's artisanal dog treats identity, following the vibrant orange gradient aesthetic from "Snacks of Substance" mockups while maintaining all Spanish content.

## User Stories

- As a potential customer, I want to immediately understand what HuesoLoko offers so that I can decide if their products are right for my dog
- As a mobile user, I want a fast, visually appealing experience that works seamlessly on my phone so that I can browse products on the go

## Specific Requirements

**Navbar with Pill-Shaped Container**
- Wrap navbar in a cream-colored pill-shaped container with subtle border
- Position logo centered with navigation links on left (TIENDA, NOSOTROS, PREGUNTAS)
- Place cart icon with count badge and search icon on right side
- Add thin dark orange accent line below navbar container
- Ensure sticky positioning with transparent background initially, cream on scroll
- Mobile: collapse navigation links into hamburger menu, keep logo and cart visible

**Hero Section with Orange Gradient Background**
- Full-width vibrant orange gradient background (135deg, #FF6B35 to #F7931E)
- Centered cream-colored content card with large border-radius (40px)
- Left side: headline "Premios naturales. horneados con amor." with alternating text/primary colors
- Right side: three product images with hand-drawn circle outlines (orange, blue, yellow)
- Add subtle doodle decorations (squiggles, zigzags) on gradient background and around products
- Feature badges bar at bottom of card with horizontal scroll on mobile

**Product Grid Section**
- Section title "Nuestros Favoritos" with primary color accent
- Three product cards: Hueso Gigante (Bs 85), Higado Chips (Bs 120), Loko Mix (Bs 150)
- Each card: white background, large border-radius (24px), soft shadow
- Product image centered with colored circle outline decoration
- Product name, description, and CTA button with price
- Cards use staggered Framer Motion animation on scroll into view

**Brand Story Section**
- Contrasting full-width section with solid orange background (#D95D39)
- Diagonal clip-path edges for visual interest
- Centered content with fire icon badge, headline "Que nos hace Lokos?"
- Body copy explaining traditional clay-oven baking method
- White inverted button style for CTA "NUESTRA HISTORIA"
- Subtle white doodle elements in background at low opacity

**Footer with Social Links**
- Dark charcoal background (#2D2A26) with white text
- Centered social media icons (Instagram, Facebook, WhatsApp) in circular hover buttons
- Tagline "Hecho con amor y barro en Cochabamba"
- Minimum touch target size of 44x44px for accessibility

**Design System Updates**
- Primary colors: orange gradient (#FF6B35 to #F7931E), cream (#FFF8F0), charcoal (#2D2A26)
- Accent colors: yellow (#FFD23F), blue (#4FC3F7), green (#7CB342)
- Typography: Baloo 2 for headings (600-800 weight), Nunito for body (400-700 weight)
- Border radius scale: 12px (sm), 24px (md), 40px (lg), 100px (pill)
- Hard shadow style: 4px 4px 0px charcoal for buttons

**Button Styles**
- Primary CTA: gradient fill, pill shape, hard shadow, uppercase text with arrow icon
- Outline variant: transparent background, colored border, fills on hover
- Hover: translate -2px/-2px with larger shadow
- Active: translate 2px/2px with no shadow
- Focus: 2px outline with 2px offset for accessibility

**Feature Badges Bar**
- Four badges: "Ahumado Tradicional", "100% Natural", "Hecho en Familia", "Sin Conservadores"
- Each badge: icon (emoji or SVG) + text label
- Separated by vertical dividers
- Horizontal scrolling on mobile, full display on desktop
- Hide text labels on small mobile, show icons only

**Responsive Breakpoints**
- Mobile-first approach with breakpoints at 768px (tablet) and 1024px (desktop)
- Hero: stacked layout on mobile, side-by-side on tablet+
- Product grid: 1 column mobile, 2 columns tablet, 3 columns desktop
- Typography scales using clamp() for fluid sizing

## Visual Design

**`planning/visuals/original-e4af4e901efa07d6f84dddd7d6991118.webp`**
- Hero layout reference: cream card on orange gradient background
- "Full.filled." tagline style with bold typography and period emphasis
- Three product images with colorful hand-drawn circle outlines (orange, blue, yellow)
- Scattered doodle elements (squiggles, zigzags) around products
- Feature badges bar at bottom with icons and text
- Pill-shaped navbar with centered logo and navigation

**`planning/visuals/original-394c03419b7ad6a2b82276805b9b09af.webp`**
- Product detail page layout (future reference, out of scope)
- Star ratings and reviews display pattern
- Flavor selector dropdown styling
- Quantity controls with +/- buttons
- Expandable sections for Ingredients and Nutrition
- Consistent navbar and doodle decoration style

**`planning/visuals/original-069d5c368b345fa8fc0bb4a520b60073.webp`**
- Product card variations with different colored backgrounds (blue, orange, brown)
- Testimonial speech bubble design in orange/red with white text
- "You may also like" product recommendation section layout
- Nutritional information display pattern (bulleted list)
- Hand-drawn style decorative elements throughout

## Existing Code to Leverage

**`/src/index.css` - Design System Foundation**
- CSS custom properties already defined for colors, spacing, typography, and shadows
- Button styles (btn-primary, btn-cta, btn-outline) with hard shadow pattern
- Animation keyframes (float, wiggle) and reduced motion preference handling
- Container utility class and responsive hidden/visible utilities

**`/src/components/decorations/Doodles.jsx` - SVG Doodle Components**
- Reusable Squiggle, Zigzag, Dots, Star, Bone, PawPrint, CurvedArrow components
- Accept color, size, rotation props for flexible positioning
- Already using CSS variables for default colors
- Include aria-hidden for accessibility

**`/src/components/decorations/CircleOutline.jsx` - Product Image Decoration**
- Hand-drawn irregular circle outline wrapper component
- Color mapping for orange, blue, yellow, green variants
- Configurable size, strokeWidth, and offset props
- Wraps children content with SVG outline overlay

**`/src/components/landing/ProductPlaceholder.jsx` - Placeholder Images**
- SVG-based placeholder images for bone, chips, mix product types
- Gradient backgrounds with white silhouette shapes
- Reuse until real product photography is available
- Integrated smoke/doodle decorative elements

**`/src/components/landing/` - Existing Component Structure**
- LandingPage.jsx orchestrates section order (Navbar, Hero, ProductGrid, Story, Footer)
- Framer Motion already integrated for scroll animations with viewport detection
- JSX style blocks pattern for component-scoped CSS
- Mobile-first responsive media queries established

## Out of Scope

- Functional shopping cart with add/remove items
- WhatsApp integration or click-to-chat functionality
- Backend API or database connections
- User authentication or account management
- Product detail pages (individual product views)
- Payment processing or checkout flow
- Contact form submission functionality
- Search functionality implementation
- Multi-language support (Spanish only)
- SEO optimization beyond basic meta tags
