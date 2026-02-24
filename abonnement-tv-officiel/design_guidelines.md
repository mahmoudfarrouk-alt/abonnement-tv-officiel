# Design Guidelines: IPTV France - Premium Subscription Platform

## Design Approach
**Reference-Based Approach**: Apple + Modern SaaS aesthetic (Stripe-like restraint with premium feel)

**Rationale**: E-commerce subscription service requiring trust, clarity, and premium positioning. Visual design differentiates in competitive IPTV market while maintaining professional credibility.

---

## Core Design Elements

### Typography
- **Primary Font**: Inter or SF Pro Display (Google Fonts CDN)
- **Secondary Font**: Inter (all weights)
- **Hierarchy**:
  - H1: text-5xl md:text-6xl font-bold (Hero titles)
  - H2: text-3xl md:text-4xl font-semibold (Section headers)
  - H3: text-xl md:text-2xl font-semibold (Subsections)
  - Body: text-base md:text-lg (16-18px)
  - Small: text-sm (Legal, captions)

### Layout System
**Spacing Primitives**: Tailwind units of 4, 6, 8, 12, 16, 20, 24
- Section padding: py-16 md:py-24
- Component spacing: gap-6 md:gap-8
- Container: max-w-7xl mx-auto px-4 md:px-6

### Color Palette (User Specified)
- Primary: Royal Blue (#2563EB or #1E40AF)
- Neutral: White (#FFFFFF)
- Dark: Charcoal Gray (#1F2937)
- Accents: Light gray backgrounds (#F9FAFB), subtle borders (#E5E7EB)

---

## Page-Specific Layouts

### Home Page (6-7 Sections)
1. **Hero Section**: Full-width (min-h-[600px]) with gradient background overlay, centered content
   - Large H1 headline + subtitle + dual CTA buttons
   - Background: Subtle gradient or abstract tech pattern
   
2. **Benefits Grid**: 3-column layout (grid-cols-1 md:grid-cols-3) highlighting stability, 4K quality, 24/7 support
   - Icon + title + description cards with subtle hover elevation

3. **Pricing Table**: 4-column responsive grid (1/3/6/12 months plans)
   - Card-based design with featured plan highlighted
   - Clear pricing, features list, CTA per plan

4. **Device Compatibility**: Multi-column grid (grid-cols-2 md:grid-cols-4 lg:grid-cols-6) showcasing logos
   - Smart TV, Android, iOS, Fire Stick, PC, IPTV Smarters Pro

5. **Testimonials**: 3-column cards with customer quotes, names, and star ratings

6. **FAQ Accordion**: Single-column, expandable sections with clean typography

7. **Final CTA**: Centered section with prominent call-to-action

### Subscription Page
- Hero: Clean title + subtitle explaining service
- **Pricing Comparison Table**: Detailed feature matrix with checkmarks
- Side-by-side plan cards with hover states
- CTA buttons on every plan card

### Installation Guide Page
- Sidebar navigation (desktop) listing all device types
- Main content: Step-by-step tutorials with numbered lists
- Placeholder areas for tutorial images/screenshots (<!-- IMAGE: IPTV Smarters setup screenshot -->)
- Collapsible sections per device type

### Free Trial Page
- Centered form layout (max-w-2xl)
- Clean input fields with floating labels
- Device selection dropdown
- Large submit CTA

### Contact Page
- 2-column layout: Form (left) + Contact info (right)
- WhatsApp button integration
- Email display with icon
- Map placeholder (optional)

### Legal Pages (5 pages)
- Single-column, prose layout (max-w-4xl)
- Clear heading hierarchy
- Readable line-height (leading-relaxed)
- Table of contents navigation (sidebar on desktop)

---

## Component Library

### Navigation
- Sticky header with transparent-to-solid transition on scroll
- Logo left, nav links center, CTA button right
- Mobile: Hamburger menu with slide-in overlay
- Items: Accueil, Abonnements, Installation, Test Gratuit, Contact

### Buttons
- Primary: Filled royal blue with white text, rounded-lg, px-8 py-3
- Secondary: Outlined blue with blue text
- CTA: Larger (px-10 py-4) with subtle shadow
- Hover: Slight scale (scale-105) + brightness increase

### Cards
- White background with subtle shadow (shadow-md)
- Rounded corners (rounded-xl)
- Padding: p-6 md:p-8
- Hover: shadow-lg transition

### Form Inputs
- Border style with focus:ring-2 ring-blue-500
- Floating labels or clear placeholders
- Error states with red border + message
- Rounded corners (rounded-lg)

### Icons
- Use Heroicons (CDN) for UI elements
- Device icons: Custom SVG or placeholder comments

### Footer
- Multi-column layout (4 sections): Services, Resources, Legal, Contact
- Newsletter signup form
- Social media links
- WhatsApp floating button (bottom-right, fixed position)

---

## Images
1. **Hero Background**: Abstract tech/streaming imagery with blue overlay (1920x1080)
2. **Installation Guide**: Device-specific screenshots (placeholder comments)
3. **Testimonial Avatars**: Generic user avatars or initials
4. **Device Compatibility**: Logo icons for each platform

---

## Animations (Minimal)
- Fade-in on scroll for section reveals (IntersectionObserver)
- Button hover scale transformations
- Smooth accordion expand/collapse
- Mobile menu slide transition

**No complex animations** - focus on performance and clarity.

---

## Accessibility & SEO
- Semantic HTML5 structure
- ARIA labels for interactive elements
- Alt text for all images
- Meta tags optimized per page with French keywords
- Open Graph tags for social sharing
- Mobile-first responsive (320px to 1920px+)