# Style Guide - Persian eBooks Platform

## Color Palette

### Primary Colors
- **Teal Primary**: `oklch(0.55 0.15 180)` - Main brand color for CTAs and accents
- **Green Accent**: `oklch(0.6 0.12 165)` - Secondary accent for highlights

### Neutrals
- **White**: `oklch(1 0 0)` - Main background
- **Off-white**: `oklch(0.99 0 0)` - Card backgrounds
- **Light Gray**: `oklch(0.96 0 0)` - Secondary backgrounds
- **Dark Gray**: `oklch(0.2 0 0)` - Primary text
- **Medium Gray**: `oklch(0.5 0 0)` - Secondary text

### Usage
- Primary buttons: Teal with white text
- Secondary buttons: Outline with teal border
- Backgrounds: White and light gray alternating sections
- Text: Dark gray for body, medium gray for secondary

## Typography

### Font Family
- **Primary**: Vazir (Persian web font)
  - Regular (400) - Body text
  - Medium (500) - Subheadings
  - Bold (700) - Headings

### Font Sizes
- **Hero Heading**: 4xl-7xl (responsive)
- **Section Headings**: 3xl-4xl
- **Card Titles**: xl
- **Body Text**: base (16px)
- **Small Text**: sm (14px)

### Line Height
- Body text: 1.5 (leading-relaxed)
- Headings: 1.2 (leading-tight)

## Spacing System

### Container
- Max width: 1280px
- Padding: 1rem (mobile), 1.5rem (desktop)

### Section Spacing
- Vertical padding: 3rem (mobile), 4-6rem (desktop)
- Gap between elements: 1-1.5rem

### Component Spacing
- Card padding: 1.5rem
- Button padding: 0.75rem 2rem
- Input height: 3.5rem

## Border Radius
- Small: 0.5rem
- Medium: 0.75rem
- Large: 1rem
- Extra Large: 2.5rem (phone mockup)

## Components

### Buttons
- **Primary**: Teal background, white text, rounded-lg
- **Secondary**: Outline, teal border, rounded-lg
- **Sizes**: sm (h-9), default (h-10), lg (h-12)

### Cards
- Background: Off-white
- Border: 1px light gray
- Radius: 0.75rem
- Shadow: Subtle on hover
- Padding: 1.5rem

### Input Fields
- Height: 3.5rem
- Border: 2px light gray
- Focus: 2px ring in teal
- Radius: 0.75rem

### Icons
- Size: 1rem (small), 1.25rem (medium), 1.5rem (large)
- Color: Teal for primary, gray for secondary

## Responsive Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## RTL Layout
- Direction: RTL for all text and layout
- Icons: Positioned on the right for leading, left for trailing
- Navigation: Right to left flow
- Scrolling: Right to left for horizontal carousels

## Accessibility
- Minimum contrast ratio: 4.5:1 for body text
- Focus indicators: 2px ring in teal
- Alt text: Required for all images
- Semantic HTML: Proper heading hierarchy

## Interactions
- Hover: Scale 1.05 for cards, opacity 0.9 for buttons
- Transition: 200-300ms ease
- Focus: Visible ring indicator
- Active: Slight scale down (0.98)
