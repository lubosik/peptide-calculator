# Phase 1: Branding Extraction - Complete

## Vici Peptides Brand Identity

### Color Palette (Extracted from tailwind.config.ts and globals.css)

```css
--vici-ivory: #F6F1EB;      /* Primary background - soft ivory */
--vici-charcoal: #2B2B2B;   /* Primary text - dark charcoal */
--vici-stone: #CFC7BC;      /* Secondary neutral - muted stone */
--vici-taupe: #E6DED4;      /* Light taupe - hover states, shadows, dividers */
```

### Typography

- **Font Family**: `'Times New Roman', 'Times', serif`
- **Headings**: 
  - Font weight: 700 (bold)
  - Letter spacing: -0.02em
  - Line height: 1.2-1.4
- **Body Text**:
  - Line height: 1.7
  - Font weight: 400 (normal)

### Spacing & Layout

- **Container Padding**: `px-4` (16px horizontal)
- **Section Spacing**: `py-12` (48px vertical)
- **Card Padding**: `p-6` to `p-8` (24px-32px)
- **Input Padding**: `px-4 py-2` (16px horizontal, 8px vertical)
- **Button Padding**: `px-4 py-2` (standard) or `px-6 py-3` (large)

### Border Radius

- **Standard**: `rounded-lg` (8px)
- **Buttons**: `rounded-lg` (8px)
- **Cards**: `rounded-lg` (8px)

### Shadows

- **Subtle**: `0 2px 8px rgba(43, 43, 43, 0.08)`
- **Card**: `0 4px 12px rgba(43, 43, 43, 0.15)`
- **Hover**: `0 2px 8px rgba(43, 43, 43, 0.15)`

### Transitions

- **Duration**: `400ms` (0.4s)
- **Easing**: `ease` or `ease-out`
- **Properties**: `transition-all duration-400`

### Button Styles

**Primary Button:**
```css
background: #2B2B2B; /* charcoal */
color: #F6F1EB; /* ivory */
hover: background: rgba(43, 43, 43, 0.9); /* charcoal/90 */
border-radius: 8px;
padding: 12px 24px;
font-weight: 500;
```

**Secondary Button:**
```css
background: transparent;
color: #2B2B2B; /* charcoal */
border: 2px solid #2B2B2B; /* charcoal */
hover: background: #E6DED4; /* taupe */
border-radius: 8px;
padding: 12px 24px;
```

### Input Field Styles

```css
background: #F6F1EB; /* ivory */
border: 1px solid #E6DED4; /* taupe */
border-radius: 8px;
padding: 8px 16px;
color: #2B2B2B; /* charcoal */
focus: outline: none;
focus: ring: 2px solid rgba(43, 43, 43, 0.2);
```

### Responsive Breakpoints

- **Mobile**: < 640px (sm)
- **Tablet**: 640px - 1024px (md)
- **Desktop**: > 1024px (lg)

### Container Widths

- **Max Width**: `max-w-4xl` (896px) for content
- **Container**: `container mx-auto px-4`

## Implementation Notes

All styles will be replicated using CSS variables and matching the exact hex values, font families, spacing, and transition timings found in the Vici Peptides codebase.

