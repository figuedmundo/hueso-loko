# Specification: Landing Page Redesign

## Goal

Redesign the HuesoLoko landing page with a vibrant orange gradient aesthetic inspired by "Snacks of Substance", featuring playful doodle decorations, updated typography (Baloo 2 + Nunito), and mobile-first responsive design - all in Spanish.

## User Stories

- As a visitor, I want to immediately understand that HuesoLoko sells natural, artisanal dog treats so that I can decide if the products match my dog's needs
- As a potential customer, I want to see the available products with clear pricing so that I can make a purchase decision
- As a mobile user, I want a fast, visually appealing experience that works well on my phone so that I can browse products anywhere

## Specific Requirements

**Orange Gradient Background System**
- Replace cream background with vibrant orange gradient: `linear-gradient(135deg, #FF6B35 0%, #F7931E 100%)`
- Hero section uses full gradient background with scattered doodle decorations
- Content card (navbar + hero content) sits on cream/white `#FFF8F0` background with rounded corners
- Feature badges bar positioned at bottom of hero card, scrollable horizontally on mobile

**Updated Color Palette**
- Primary orange start: `#FF6B35` (vibrant coral-orange)
- Primary orange end: `#F7931E` (warm amber)
- Dark orange for hover: `#E85A24`
- Cream background: `#FFF8F0`
- Dark text: `#2D2A26`
- Accent yellow: `#FFD23F`
- Accent green: `#7CB342`
- Accent blue: `#4FC3F7` (for doodle outlines around products)

**Typography System (Baloo 2 + Nunito)**
- Headings: Baloo 2, weights 600-800
- Body text: Nunito, weights 400-700
- Hero headline: 4rem mobile, 6rem desktop, weight 800
- Section titles: 2.5rem mobile, 3.5rem desktop, weight 700
- Body text: 1rem mobile, 1.125rem desktop, weight 400
- Button text: 0.875rem, weight 700, uppercase with letter-spacing

**Playful Doodle Decorations**
- SVG squiggles and zigzag lines in brand colors scattered on orange gradient areas
- Hand-drawn style outlines (orange, blue, yellow) around product images
- Decorative dots, stars, and curved arrows as accent elements
- Bone and paw print doodles for brand personality
- Implement as absolutely positioned SVG elements with subtle CSS animations

**Hero Section Redesign**
- Headline: "Premios naturales, horneados con amor" with period-separated styling
- Subheadline: "Elaborados a mano en Cochabamba con ingredientes 100% naturales. 12 horas en horno de barro tradicional."
- CTA button: "VER PRODUCTOS" with double chevron icon, pill shape with dark border
- Right side: Grouped circular product/dog images with colorful hand-drawn outlines and doodle accents
- Layout: Stacked on mobile, side-by-side on desktop (968px+)

**Feature Badges Bar**
- Horizontal scrolling bar with 4 badges: "Ahumado Tradicional", "100% Natural", "Hecho en Familia", "Sin Conservadores"
- Each badge: icon + text, orange/terracotta color, separated by vertical dividers
- Positioned at bottom edge of hero content card
- Smooth horizontal scroll on mobile with no visible scrollbar

**Product Grid (3 Products)**
- Product 1: "Hueso Gigante" - "Hueso Ahumado Loko - Cocido 12 horas en horno de barro" - Bs 85.00
- Product 2: "Higado Chips" - "Crujiente, nutritivo y lleno de hierro" - Bs 120.00
- Product 3: "Loko Mix" - "Variedad deshidratada para entrenamiento" - Bs 150.00
- Card design: White background, large border-radius (30px), subtle shadow, colored hand-drawn outline accent
- Placeholder images: Styled silhouettes with gradient fills and doodle accents (bone shapes, chip circles, mixed treats)
- Simple CTA button per card: "Ver Producto - Bs XX.00" (no quantity selector - cart is out of scope)

**Story Section Update**
- Background: Solid terracotta `#D95D39` with diagonal clip-path
- Spanish copy: "Que nos hace Lokos?" headline
- Content about traditional clay oven process in Spanish
- CTA: "NUESTRA HISTORIA" button with hard shadow style
- Decorative doodles in semi-transparent white

**Footer Simplification**
- Dark smoke background `#2D2A26`
- Social links: Instagram, Facebook, WhatsApp (icons only or icon + text)
- Copyright in Spanish: "Hecho con amor y barro en Cochabamba"
- Minimal design, centered layout

## Visual Design

**`docs/original-e4af4e901efa07d6f84dddd7d6991118.webp`**
- Orange gradient background fills entire viewport with white squiggle doodles scattered
- White/cream content card with large border-radius contains navbar and hero content
- Logo centered in navbar with nav links left, cart/search icons right
- Hero has bold headline left, stacked circular product images right with colorful outline accents
- Feature badges bar at bottom with icons, horizontal scroll, terracotta color text
- Products have overlapping circular arrangement with hand-drawn outlines (orange, blue, yellow)

**`docs/original-394c03419b7ad6a2b82276805b9b09af.webp`**
- Same orange gradient and doodle pattern continues on inner pages
- Product card has large circular image with decorative blob shape behind
- Expandable sections for ingredients/nutrition (accordion pattern)
- Feature badges displayed in 2x2 grid next to product details
- Add to cart button is pill-shaped with price displayed inline
- Consistent typography and color usage throughout

## Existing Code to Leverage

**`/src/components/landing/Hero.jsx`**
- Existing blob SVG background pattern can be adapted for new doodle system
- Scribble SVG elements provide foundation for decorative doodles
- Flex layout structure for hero-content and hero-visual is reusable
- Media query breakpoint at 968px for desktop layout switch

**`/src/components/landing/Features.jsx`**
- Features bar layout with flex and gap is a good starting point
- Icon + text pattern for badges can be extended to 4 items
- Add horizontal scroll behavior and hide scrollbar for mobile

**`/src/index.css`**
- CSS custom properties system should be extended with new orange palette colors
- Button styles (btn-primary, btn-outline) provide foundation for new button variants
- Hard shadow pattern (`--shadow-hard`) aligns with mockup aesthetic
- Container, spacing, and border-radius variables are well-established

**`/src/components/landing/ProductGrid.jsx`**
- Card layout with border-radius and hover transform can be simplified
- Grid auto-fit pattern with minmax works well for responsive grid
- Remove quantity selector and rating components (out of scope for this redesign)

**`/src/components/landing/Story.jsx`**
- Clip-path diagonal section is already implemented and matches new design
- Icon badge pattern with semi-transparent background is reusable
- Background doodle SVG positioning pattern can be expanded

## Out of Scope

- Functional shopping cart or cart state management
- WhatsApp integration or contact forms
- Backend API or database connections
- User authentication or account features
- Product detail pages (only landing page)
- Real product photography (use styled placeholders)
- Checkout or payment processing
- Mobile hamburger menu functionality (visual only)
- Search functionality
- Multi-language support (Spanish only)
