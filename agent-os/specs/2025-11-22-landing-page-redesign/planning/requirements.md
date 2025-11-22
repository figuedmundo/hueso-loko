# Spec Requirements: Landing Page Redesign

## Initial Description

Fix and beautify the landing page for deployment. Create a modern, legible design that reflects the brand values of HuesoLoko / Perro Loko - natural clay-oven baked dog treats from Cochabamba, Bolivia.

**Key Constraints:**
- NOT using Tailwind CSS - custom CSS approach with artistic freedom
- Should reference provided mockup inspiration images from "Snacks of Substance" website
- Must be deployment-ready

**Brand Context:**
- **Brand Name:** HuesoLoko / Perro Loko
- **Product:** Natural, artisanal clay-oven baked dog treats
- **Location:** Cochabamba, Bolivia
- **Tagline:** "Premios naturales, horneados con amor"

## Requirements Discussion

### First Round Questions

**Q1:** Color Palette - Should we adopt the vibrant orange gradient style from mockup or maintain current terracotta palette?
**Answer:** Adopt vibrant orange gradient style from "Snacks of Substance" mockup. Warm orange gradients with playful colorful accents.

**Q2:** Typography - What font style preference for headings and body text?
**Answer:** User wants suggestions. Looking for modern, playful fonts that work well for a pet treats brand in Spanish.

**Q3:** Hero Section - What should be the main focus and tagline?
**Answer:** Show HuesoLoko brand. Main tagline: "Premios naturales, horneados con amor". Dog-focused imagery. User wants copy suggestions for hero.

**Q4:** Products Display - What products should be featured?
**Answer:** Three products confirmed:
| Product | Name | Description | Price |
|---------|------|-------------|-------|
| 1 | Hueso Gigante | Hueso Ahumado Loko - Cocido 12 horas en horno de barro | Bs 85.00 |
| 2 | Higado Chips | Crujiente, nutritivo y lleno de hierro | Bs 120.00 |
| 3 | Mix Premios (Loko Mix) | Variedad deshidratada para entrenamiento | Bs 150.00 |

No product photography yet - need placeholder approach.

**Q5:** Feature Badges - What key selling points to highlight?
**Answer:** Four badges confirmed:
- Ahumado Tradicional (Traditional Smoked)
- 100% Natural
- Hecho en Familia (Family Made)
- Sin Conservadores (No Preservatives)

**Q6:** Decorative Elements - What visual style for backgrounds and accents?
**Answer:** YES - Adopt playful doodle/scribble aesthetic from mockup. Squiggles, dots, hand-drawn accents. Keep some blob shapes too.

**Q7:** Mobile Experience Priority?
**Answer:** Mobile-first design priority.

**Q8:** Language?
**Answer:** All Spanish.

**Q9:** Scope boundaries?
**Answer:**
- **In Scope:** Landing page only (visual redesign)
- **Out of Scope (deferred):** Functional cart, WhatsApp integration, backend

### Existing Code to Reference

**Similar Features Identified:**
- Existing landing page components: `/src/components/landing/`
  - `Hero.jsx` - Current hero section
  - `Navbar.jsx` - Navigation component
  - `Story.jsx` - Brand story section
  - `Features.jsx` - Feature badges section
  - `ProductGrid.jsx` - Product display component
  - `Footer.jsx` - Footer component
- Current CSS design system: `/src/index.css`
  - Existing CSS variables for colors, spacing, typography
  - Button styles with "hard shadow" cartoon look
  - Blob background utilities

### Follow-up Questions

No follow-up questions needed - requirements are comprehensive.

## Visual Assets

### Files Provided:
No visual assets provided in the visuals folder.

### Visual Reference Notes:
User referenced "Snacks of Substance" website mockups showing:
1. Homepage hero with orange gradient, playful doodles, bold typography, feature badges
2. Product detail page with star ratings, flavor selectors, quantity controls, expandable sections

## Requirements Summary

### Functional Requirements
- Redesigned landing page with vibrant orange gradient color scheme
- Hero section featuring HuesoLoko brand with main tagline
- Product display grid showing 3 confirmed products with placeholder images
- Feature badges section highlighting 4 key selling points
- Playful decorative elements (doodles, squiggles, dots)
- Mobile-first responsive design
- All content in Spanish

### Reusability Opportunities
- Existing component structure in `/src/components/landing/` can be enhanced
- Current CSS design system in `/src/index.css` provides foundation (variables, spacing, button styles)
- Existing Framer Motion setup for animations
- Current Fredoka (headings) and Quicksand (body) fonts may need evaluation

### Scope Boundaries

**In Scope:**
- Visual redesign of landing page
- Hero section with brand messaging and CTA
- Product grid with 3 products (placeholder images)
- Feature badges (4 badges)
- Decorative doodle/squiggle elements
- Mobile-first responsive layout
- Updated color palette (orange gradients)
- Typography system (recommendations below)
- Footer updates

**Out of Scope:**
- Functional shopping cart
- WhatsApp integration
- Backend functionality
- User authentication
- Product detail pages
- Payment processing

### Technical Considerations
- React 19 with Vite 7 (existing setup)
- Custom CSS approach (no Tailwind)
- Framer Motion for animations
- Mobile-first breakpoints
- CSS custom properties for design tokens
- Existing component structure to build upon

---

## Design Recommendations

### Typography Recommendations

Based on the playful, artisanal brand personality and Spanish language requirements, here are recommended font pairings:

**Option A: Playful & Bold (Recommended)**
- **Headings:** Fredoka (current) OR **Baloo 2** - Rounded, friendly, excellent Spanish support
- **Body:** Nunito - Soft, readable, pairs well with playful headings
- **Why:** Both fonts have rounded terminals that feel approachable and fun, perfect for a pet brand

**Option B: Modern & Clean**
- **Headings:** Poppins Bold - Geometric, modern, confident
- **Body:** Poppins Regular - Consistent family for easy pairing
- **Why:** Single font family simplifies implementation, highly legible, excellent Spanish support

**Option C: Artisanal & Warm**
- **Headings:** Outfit Bold - Modern with subtle warmth
- **Body:** Quicksand (current) - Already established, soft and friendly
- **Why:** Outfit adds a fresh modern feel while keeping the warm Quicksand for readability

**Recommendation:** Option A (Baloo 2 + Nunito) best captures the playful, artisanal feel of handmade dog treats while ensuring excellent readability in Spanish.

### Hero Copy Suggestions

**Main Headline Options:**
1. "Premios naturales, horneados con amor" (Current tagline - strong)
2. "Tu perro merece lo mejor de la naturaleza"
3. "Premios artesanales que tu perro va a amar"
4. "De nuestro horno de barro a la cola de tu perro"

**Subheadline/Supporting Copy Options:**
1. "Elaborados a mano en Cochabamba con ingredientes 100% naturales. Sin conservadores, sin aditivos, solo amor."
2. "Horneados 12 horas en horno de barro tradicional. Premios que puedes sentir y tu perro puede saborear."
3. "Snacks saludables hechos con recetas familiares y el mejor humo de la Llajta."

**CTA Button Text Options:**
- Primary: "Ver Productos" / "Conocer Premios" / "Descubrir Sabores"
- Secondary: "Nuestra Historia" / "Conocenos"

**Recommended Hero Copy:**
```
Headline: "Premios naturales, horneados con amor"
Subheadline: "Elaborados a mano en Cochabamba con ingredientes 100% naturales. 12 horas en horno de barro tradicional."
CTA: "Ver Productos"
```

### Placeholder Image Recommendations

Since product photography is not yet available, here are approaches for the product grid:

**Option A: Illustrated Style (Recommended)**
- Create or commission simple, playful illustrations of each product
- Match the doodle aesthetic of the overall design
- Benefits: On-brand, scalable, doesn't look "placeholder-y"
- Tools: Canva, Figma, or commission from illustrator

**Option B: Styled Silhouettes**
- Create solid color silhouettes of bone/treat shapes
- Use brand colors (orange gradients) as fills
- Add playful doodle accents around them
- Benefits: Quick to create, consistent with design language

**Option C: Photo Direction Cards**
- Design attractive "coming soon" or styled cards
- Include product name and description prominently
- Use gradient backgrounds with decorative elements
- Add subtle icon representing each product type

**Option D: AI-Generated Placeholders**
- Use AI image generation for realistic product mockups
- Style: "artisanal smoked dog bone on rustic wood background, warm lighting"
- Benefits: Realistic feel, quick to generate
- Risk: May not match actual products when photography is ready

**Recommended Approach:**
Use **Option B (Styled Silhouettes)** combined with the playful doodle aesthetic. Create simple shapes for:
- Hueso Gigante: Large bone silhouette with smoke doodles
- Higado Chips: Circular chip shapes scattered
- Loko Mix: Mixed treat shapes in a bowl/bag outline

This approach:
- Integrates with the doodle design language
- Doesn't look like "missing" images
- Easy to implement with CSS/SVG
- Smooth transition when real photos are added

### Color Palette Update

Based on the "vibrant orange gradient" direction, here's the recommended update to the CSS variables:

```css
:root {
  /* Updated "Vibrant Orange" Palette */
  --color-cream: #FFF8F0;           /* Keep warm background */
  --color-orange-start: #FF6B35;    /* Gradient start - vibrant orange */
  --color-orange-end: #F7931E;      /* Gradient end - warm amber */
  --color-orange-dark: #E85A24;     /* Hover/active states */
  --color-smoke: #2D2A26;           /* Darker text for contrast */
  --color-accent-yellow: #FFD23F;   /* Playful yellow accent */
  --color-accent-green: #7CB342;    /* Natural/healthy accent */
  --color-accent-pink: #FF8A80;     /* Playful pink accent */
  --color-white: #FFFFFF;

  /* Gradient definitions */
  --gradient-hero: linear-gradient(135deg, var(--color-orange-start) 0%, var(--color-orange-end) 100%);
  --gradient-button: linear-gradient(90deg, var(--color-orange-start) 0%, var(--color-orange-end) 100%);
}
```

### Decorative Elements Guide

**Doodle/Scribble Elements to Include:**
- Wavy underlines under key text
- Hand-drawn circles/rings around feature badges
- Squiggly arrows pointing to CTAs
- Scattered dots and stars as background accents
- Bone and paw print doodles in margins
- Smoke/steam swirls near "ahumado" references

**Implementation Approach:**
- Create SVG doodles for reusability
- Position as absolutely-placed decorative elements
- Use CSS animations for subtle movement (optional)
- Maintain blob shapes from current design as additional layer
