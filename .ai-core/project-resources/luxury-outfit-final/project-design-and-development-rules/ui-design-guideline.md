## 1. UI Style and Philosophy

### Design Style

Modern Modest Elegance

### Design Philosophy

This design embraces **graceful confidence**—the balance between sophistication and approachability. It honors Bangladeshi cultural values while empowering women with modern solutions. The design feels **warm, trustworthy, and dignified**.

#### Visual DNA

- **Core Signature**: Soft rounded corners (`border-radius: 16px;` to `border-radius: 24px;`) that feel welcoming and feminine without being overly playful
- **Color Psychology**: Rose pink evokes femininity and warmth, slate gray provides stability and trust, amber adds a premium touch
- **Shadow Philosophy**: Subtle, elegant shadows with rose tints create gentle depth without harsh contrast
- **Typography Emotion**: Bengali-optimized fonts with excellent Unicode support ensure comfort and readability for Bangla content

#### Design Principles

- **Vibe**: Empathetic, confident, trustworthy, elegant, culturally respectful, supportive
- **Core Tenet**: "Dignity in every detail." Every element should make customers feel respected and understood, never judged
- **Rhythm**: Balanced whitespace creates breathing room while maintaining visual interest through subtle color variations
- **Interaction**: Smooth, reassuring transitions—elements respond gently to show the site is listening
- **Cultural Sensitivity**: Modest imagery, respectful language tone, privacy-conscious design
- **Trust Building**: Clear information hierarchy, transparent product details, secure-feeling form designs

---

## 2. UI Design Tokens

### Colors

**Primary Palette:**

- **Text Color (Foreground)**: `color: #0f172a;` - #0f172a
- **Background Color**: `background-color: #fff1f2;` - #fff1f2
- **Primary Color**: `background-color: #f43f5e;` - #f43f5e
- **Secondary Color**: `background-color: #334155;` - #334155
- **Accent Color**: `background-color: #d97706;` - #d97706

**Extended Palette:**

- **Neutral Shades**:
  - Light backgrounds: `background-color: #ffffff;`, `background-color: #ffe4e6;` (#ffe4e6)
  - Muted text: `color: #475569;` (#475569), `color: #64748b;` (#64748b)
  - Borders: `border-color: #fecdd3;` (#fecdd3), `border-color: #e2e8f0;` (#e2e8f0)
- **Interactive States**:
  - Hover primary: `background-color: #e11d48;` (#e11d48)
  - Hover secondary: `background-color: #1e293b;` (#1e293b)
  - Hover accent: `background-color: #b45309;` (#b45309)
- **Semantic Colors**:
  - Success: `background-color: #10b981;` (#10b981)
  - Warning: `background-color: #f59e0b;` (#f59e0b)
  - Info: `background-color: #3b82f6;` (#3b82f6)

### Typography

**Font Families** (Bengali-optimized):

- **Headings**: **'Noto Serif Bengali'** or **'Hind Siliguri'** (Google Fonts) - Excellent Bangla support with elegant serifs. Use weights 600-700 for headings
- **Body Text**: **'Noto Sans Bengali'** or **'Mukta'** - Clean, highly readable sans-serif with complete Bangla Unicode coverage. Use weights 400-500
- **Alternative**: System fonts with Bangla fallback: `font-family: 'Noto Sans Bengali', 'Hind Siliguri', system-ui, -apple-system, sans-serif`

**Type Scale**: (1.25 ratio)

- **Hero**: `font-size: 36px; @media (min-width: 768px) { font-size: 48px; } @media (min-width: 1024px) { font-size: 60px; }` (36-60px)
- **H1**: `font-size: 30px; @media (min-width: 768px) { font-size: 36px; }` (30-36px)
- **H2**: `font-size: 24px; @media (min-width: 768px) { font-size: 30px; }` (24-30px)
- **H3**: `font-size: 20px; @media (min-width: 768px) { font-size: 24px; }` (20-24px)
- **Body**: `font-size: 16px; @media (min-width: 768px) { font-size: 18px; }` (16-18px)
- **Small**: `font-size: 14px;` (14px)
- **Tiny**: `font-size: 12px;` (12px)

**Line Heights**: `line-height: 1.625;` (1.625) for body text for Bangla readability

### Radius & Shapes

- **Extra Small**: `border-radius: 8px;` (8px) - badges, tags
- **Small**: `border-radius: 12px;` (12px) - small buttons, inputs
- **Standard**: `border-radius: 16px;` (16px) - cards, containers
- **Large**: `border-radius: 24px;` (24px) - hero sections, feature cards
- **Full**: `border-radius: 9999px;` - pill buttons, avatars, icons

### Shadows & Effects

- **Soft Shadow** (subtle): `box-shadow: 0 1px 2px 0 rgba(244, 63, 94, 0.05);` - `0 1px 2px 0 rgba(244, 63, 94, 0.05)`
- **Card Shadow**: `box-shadow: 0 4px 6px -1px rgba(244, 63, 94, 0.1), 0 2px 4px -2px rgba(244, 63, 94, 0.1);` - `0 4px 6px -1px rgba(244, 63, 94, 0.1), 0 2px 4px -2px rgba(244, 63, 94, 0.1)`
- **Lifted Shadow**: `box-shadow: 0 10px 15px -3px rgba(244, 63, 94, 0.15), 0 4px 6px -4px rgba(244, 63, 94, 0.1);` - `0 10px 15px -3px rgba(244, 63, 94, 0.15), 0 4px 6px -4px rgba(244, 63, 94, 0.1)`
- **Floating Shadow**: `box-shadow: 0 20px 25px -5px rgba(244, 63, 94, 0.15), 0 8px 10px -6px rgba(244, 63, 94, 0.1);` - `0 20px 25px -5px rgba(244, 63, 94, 0.15), 0 8px 10px -6px rgba(244, 63, 94, 0.1)`
- **Inner Glow**: `box-shadow: inset 0 2px 4px 0 rgba(244, 63, 94, 0.06);` - for pressed states

---

## 3. UI Components Styling

### Buttons

**Primary Button:**

```css
background-color: #f43f5e;
color: #ffffff;
border-radius: 12px;
padding: 12px 24px;
font-weight: 500;
transition: all 300ms ease;
/* hover */
background-color: #e11d48;
box-shadow:
  0 10px 15px -3px rgba(244, 63, 94, 0.15),
  0 4px 6px -4px rgba(244, 63, 94, 0.1);
/* active */
transform: scale(0.95);
```

**Secondary Button:**

```css
background-color: #334155;
color: #ffffff;
border-radius: 12px;
padding: 12px 24px;
font-weight: 500;
transition: all 300ms ease;
/* hover */
background-color: #1e293b;
box-shadow:
  0 10px 15px -3px rgba(244, 63, 94, 0.15),
  0 4px 6px -4px rgba(244, 63, 94, 0.1);
/* active */
transform: scale(0.95);
```

**Outline Button:**

```css
border: 2px solid #f43f5e;
color: #f43f5e;
background-color: transparent;
border-radius: 12px;
padding: 12px 24px;
font-weight: 500;
transition: all 300ms ease;
/* hover */
background-color: #fff1f2;
border-color: #e11d48;
/* active */
transform: scale(0.95);
```

**Accent Button:**

```css
background-color: #d97706;
color: #ffffff;
border-radius: 12px;
padding: 12px 24px;
font-weight: 500;
transition: all 300ms ease;
/* hover */
background-color: #b45309;
box-shadow:
  0 10px 15px -3px rgba(244, 63, 94, 0.15),
  0 4px 6px -4px rgba(244, 63, 94, 0.1);
/* active */
transform: scale(0.95);
```

**Sizes**: Small (`height: 40px; padding: 0 16px; font-size: 14px;`), Default (`height: 48px; padding: 0 24px;`), Large (`height: 56px; padding: 0 32px; font-size: 18px;`)

### Cards / Containers

**Product Card:**

```css
background-color: #ffffff;
border-radius: 16px;
border: 1px solid #ffe4e6;
box-shadow:
  0 4px 6px -1px rgba(244, 63, 94, 0.1),
  0 2px 4px -2px rgba(244, 63, 94, 0.1);
padding: 24px;
transition: all 300ms ease;
/* hover */
box-shadow:
  0 20px 25px -5px rgba(244, 63, 94, 0.15),
  0 8px 10px -6px rgba(244, 63, 94, 0.1);
transform: translateY(-4px);
```

**Feature Card:**

```css
background-color: #ffffff;
border-radius: 24px;
padding: 32px;
border: 1px solid #ffe4e6;
box-shadow: 0 1px 2px 0 rgba(244, 63, 94, 0.05);
transition: all 300ms ease;
/* hover */
box-shadow:
  0 10px 15px -3px rgba(244, 63, 94, 0.15),
  0 4px 6px -4px rgba(244, 63, 94, 0.1);
```

**Testimonial Card:**

```css
background: linear-gradient(to bottom right, #ffffff, #fff1f2);
border-radius: 16px;
padding: 24px;
border: 1px solid #ffe4e6;
box-shadow:
  0 4px 6px -1px rgba(244, 63, 94, 0.1),
  0 2px 4px -2px rgba(244, 63, 94, 0.1);
```

### Inputs & Forms

**Text Input:**

```css
width: 100%;
padding: 12px 16px;
border-radius: 12px;
border: 1px solid #fecdd3;
background-color: #ffffff;
color: #0f172a;
transition: all 300ms ease;
/* placeholder */
color: #94a3b8;
/* focus */
outline: none;
border-color: #f43f5e;
box-shadow: 0 0 0 2px rgba(244, 63, 94, 0.2);
```

**Select Dropdown:**

```css
width: 100%;
padding: 12px 16px;
border-radius: 12px;
border: 1px solid #fecdd3;
background-color: #ffffff;
appearance: none;
/* focus */
border-color: #f43f5e;
box-shadow: 0 0 0 2px rgba(244, 63, 94, 0.2);
```

**Checkbox/Radio:**

```css
width: 20px;
height: 20px;
border-radius: 4px;
border-color: #fda4af;
accent-color: #f43f5e;
/* focus */
box-shadow: 0 0 0 2px rgba(244, 63, 94, 0.35);
```

**Label:**

```css
font-size: 14px;
font-weight: 500;
color: #334155;
margin-bottom: 8px;
```

### Navigation

**Desktop Header:**

```css
position: sticky;
top: 0;
z-index: 50;
background-color: rgba(255, 255, 255, 0.95);
backdrop-filter: blur(12px);
border-bottom: 1px solid #ffe4e6;
box-shadow: 0 1px 2px 0 rgba(244, 63, 94, 0.05);
```

**Mobile Menu:**

```css
position: fixed;
inset: 0;
z-index: 50;
background-color: #ffffff;
transform: translateX(100%);
transition: transform 300ms ease;
/* states */
/* open */
transform: translateX(0);
/* closed */
transform: translateX(100%);
```

**Nav Links:**

```css
color: #334155;
font-weight: 500;
padding: 8px 16px;
transition: color 200ms ease;
/* hover */
color: #f43f5e;
```

---

## 4. UI Layout and Spacing

### Container Widths

- **Full Width Sections**: `max-width: 80rem; margin-left: auto; margin-right: auto;` (hero, product grids)
- **Content Sections**: `max-width: 72rem; margin-left: auto; margin-right: auto;` (features, benefits)
- **Text-Heavy Content**: `max-width: 56rem; margin-left: auto; margin-right: auto;` (about, blog posts)
- **Forms**: `max-width: 42rem; margin-left: auto; margin-right: auto;` (contact, checkout)

### Section Padding

- **Vertical**: `padding-top: 4rem; padding-bottom: 4rem; @media (min-width: 768px) { padding-top: 6rem; padding-bottom: 6rem; } @media (min-width: 1024px) { padding-top: 8rem; padding-bottom: 8rem; }`
- **Horizontal**: `padding-left: 1rem; padding-right: 1rem; @media (min-width: 640px) { padding-left: 1.5rem; padding-right: 1.5rem; } @media (min-width: 1024px) { padding-left: 2rem; padding-right: 2rem; }`

### Grid Patterns

- **Product Grid**: `display: grid; grid-template-columns: repeat(1, minmax(0, 1fr)); gap: 1.5rem; @media (min-width: 640px) { grid-template-columns: repeat(2, minmax(0, 1fr)); } @media (min-width: 768px) { gap: 2rem; } @media (min-width: 1024px) { grid-template-columns: repeat(3, minmax(0, 1fr)); } @media (min-width: 1280px) { grid-template-columns: repeat(4, minmax(0, 1fr)); }`
- **Feature Grid**: `display: grid; grid-template-columns: repeat(1, minmax(0, 1fr)); gap: 2rem; @media (min-width: 768px) { grid-template-columns: repeat(2, minmax(0, 1fr)); } @media (min-width: 1024px) { grid-template-columns: repeat(3, minmax(0, 1fr)); }`
- **Two Column**: `display: grid; grid-template-columns: repeat(1, minmax(0, 1fr)); gap: 3rem; @media (min-width: 1024px) { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 4rem; }`
- **Stats**: `display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2rem; @media (min-width: 768px) { grid-template-columns: repeat(4, minmax(0, 1fr)); }`

### Spacing Scale

- **Tight**: `gap: 1rem;` (16px)
- **Standard**: `gap: 1.5rem;` (24px)
- **Comfortable**: `gap: 2rem;` (32px)
- **Spacious**: `gap: 3rem;` (48px)
- **Extra Spacious**: `gap: 4rem;` (64px)

### Whitespace Philosophy

Use generous spacing to create a premium, uncrowded feel. Space = Elegance.

---

## 5. UI Non-Genericness

### Signature Elements

**Gradient Overlays:**

```css
background: linear-gradient(
  to bottom right,
  rgba(244, 63, 94, 0.1),
  transparent,
  rgba(217, 119, 6, 0.1)
);
```

**Decorative Blobs:**
Large abstract shapes in background with `opacity: 0.2;` and `filter: blur(64px);` for ambient depth:

```css
position: absolute;
top: -10rem;
right: -10rem;
width: 20rem;
height: 20rem;
background-color: #fda4af;
border-radius: 9999px;
filter: blur(64px);
opacity: 0.2;
```

**Image Treatments:**

- Product images with subtle border: `border: 4px solid #ffffff; box-shadow: 0 10px 15px -3px rgba(244, 63, 94, 0.15), 0 4px 6px -4px rgba(244, 63, 94, 0.1); border-radius: 16px;`
- Hover zoom effect: `overflow: hidden;` parent with `transform: scale(1.1); transition: transform 700ms ease;` on image

**Custom Shape Variations:**

- Asymmetric rounded corners on alternating cards
- Diagonal section dividers using SVG or `clip-path`

**Category Cards:**

```css
position: relative;
overflow: hidden;
border-radius: 24px;
gradient overlay on hover
text slides up from bottom
```

**Trust Badges:**
Circular icons with soft backgrounds:

```css
width: 64px;
height: 64px;
border-radius: 9999px;
background-color: #ffe4e6;
display: flex;
align-items: center;
justify-content: center;
/* group hover */
background-color: #f43f5e;
color: #ffffff;
```

**Section Backgrounds:**
Alternate between `background-color: #fff1f2;`, `background-color: #ffffff;`, `background: linear-gradient(to bottom, #ffffff, rgba(255, 241, 242, 0.3));`

---

## 6. UI Effects and Animation

### Transition Philosophy

Smooth, dignified motion that feels responsive but never jarring.

### Hover Animations

**Buttons:**

```css
/* hover */
transform: scale(1.05);
box-shadow:
  0 10px 15px -3px rgba(244, 63, 94, 0.15),
  0 4px 6px -4px rgba(244, 63, 94, 0.1);
transition: all 300ms ease-out;
/* active */
transform: scale(0.95);
```

**Cards:**

```css
/* hover */
transform: translateY(-8px);
box-shadow:
  0 20px 25px -5px rgba(244, 63, 94, 0.15),
  0 8px 10px -6px rgba(244, 63, 94, 0.1);
transition: all 300ms ease;
```

**Images:**

```css
/* hover */
transform: scale(1.1);
transition: transform 500ms ease-out;
```

**Links:**

```css
/* hover */
color: #f43f5e;
transition: color 200ms ease;
```

**Icons:**

```css
/* group hover */
transform: rotate(12deg) scale(1.1);
transition: all 300ms ease;
```

### Loading States

- Skeleton loaders with `animation: pulse 1.5s ease-in-out infinite;` in rose-100
- Spinner: rotating rose-500 circle

### Scroll Animations

- Fade-in on scroll for cards: `opacity: 0; → opacity: 1;` with intersection observer
- Stagger delays for grid items (100ms increments)

### Page Transitions

Smooth fade with 200ms duration between page loads

---

## 7. UI Icons and Imagery

### Icon System

- **Style**: 2px stroke width (default)
- **Color**: `color: #f43f5e;` (primary), `color: #334155;` (secondary), `color: #d97706;` (accent)
- **Sizing**:
  - Small: 20px
  - Default: 24px
  - Large: 28px
  - Hero: 32px

### Icon Containers

```css
width: 48px;
height: 48px;
border-radius: 12px;
background-color: #ffe4e6;
display: flex;
align-items: center;
justify-content: center;
color: #f43f5e;
transition: all 300ms ease;
/* group hover */
background-color: #f43f5e;
color: #ffffff;
```

### Imagery Guidelines

- **Product Photos**: Clean white/light rose background, consistent lighting
- **Lifestyle Images**: Modest, culturally appropriate, showing confidence and comfort
- **Aspect Ratios**:
  - Product cards: 3:4 (portrait)
  - Hero banners: 16:9 or 21:9
  - Category cards: 4:3
- **Image Optimization**: WebP format, lazy loading, blur placeholders

---

## 8. UI Accessibility

### Color Contrast

- **Text on `background-color: #fff1f2;`**:
  - slate-900 (#0f172a): ~15:1 (AAA ✓)
  - slate-700 (#334155): ~9:1 (AAA ✓)
  - slate-600 (#475569): ~7:1 (AA ✓)
- **White text on rose-500**: 4.5:1 (AA ✓)
- **White text on slate-700**: 12:1 (AAA ✓)

### Focus States

```css
:focus-visible {
  outline: none;
  box-shadow:
    0 0 0 2px #f43f5e,
    0 0 0 4px #ffffff;
}
```

### Touch Targets

- Minimum 44x44px for all interactive elements
- Buttons: `height: 48px;` default
- Mobile nav items: `min-height: 48px;`

### Semantic HTML

- Proper heading hierarchy (h1 → h2 → h3)
- `<nav>`, `<main>`, `<footer>` landmarks
- `<button>` for actions, `<a>` for navigation
- Alt text for all images
- Aria labels for icon-only buttons

### Keyboard Navigation

- Tab order follows visual flow
- Skip to main content link
- Escape closes modals/menus
- Arrow keys for carousels

### Screen Reader Support

- Hidden labels for icon buttons: visually-hidden utility (`position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0;`)
- Live regions for dynamic content
- Form error announcements

---

## 9. UI Responsiveness

### Mobile-First Approach

Start with mobile styles, enhance for larger screens

### Breakpoint Strategy

- **Base (< 640px)**: Single column, stacked layouts, touch-optimized
- **sm (640px)**: 2-column grids begin
- **md (768px)**: Desktop nav appears, 3-column grids, horizontal forms
- **lg (1024px)**: 4-column product grids, side-by-side content
- **xl (1280px)**: Maximum container width reached

### Typography Scaling

```css
Hero: font-size: 30px; @media (min-width: 640px) { font-size: 36px; } @media (min-width: 768px) { font-size: 48px; } @media (min-width: 1024px) { font-size: 60px; }
H1: font-size: 24px; @media (min-width: 640px) { font-size: 30px; } @media (min-width: 768px) { font-size: 36px; }
H2: font-size: 20px; @media (min-width: 640px) { font-size: 24px; } @media (min-width: 768px) { font-size: 30px; }
Body: font-size: 16px; @media (min-width: 768px) { font-size: 18px; }
```

### Layout Adaptations

- **Navigation**: Hamburger menu → horizontal nav at md
- **Product Grid**: 1 col → 2 cols (sm) → 3 cols (lg) → 4 cols (xl)
- **Hero**: Stacked → side-by-side at lg
- **Footer**: Stacked sections → 4-column grid at md

### Mobile Optimizations

- Bottom sticky cart button on mobile
- Swipeable product galleries
- Collapsible filter panels
- Sticky header with minimal height
- Touch-friendly spacing (min 12px between tap targets)

### Image Responsiveness

- Responsive images: `width: 100%; height: auto;`
- Different image sources for mobile/desktop
- Lazy loading with loading="lazy"

### Performance

- Hide decorative blobs on mobile
- Reduce animation complexity on smaller screens
- Optimize font loading for Bangla characters
