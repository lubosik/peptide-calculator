# Phase 3: HTML Skeleton - Complete

## Structure Overview

The HTML skeleton has been created with semantic, accessible markup following best practices:

### Document Structure
- **DOCTYPE**: HTML5
- **Language**: English (lang="en")
- **Meta Tags**: Viewport for responsive design, description for SEO
- **Title**: "Peptide Calculator | Vici Peptides"

### Main Sections

#### 1. Hero Section (`<header>`)
- **Hero Title**: "Peptide Calculator" (h1)
- **Description**: Introductory paragraph with research-only disclaimer
- Styled to match Vici Peptides heading hierarchy

#### 2. Calculator Card (`<main>`)
Contains two main sections:

##### Input Section
- **Three Input Fields**:
  1. Peptide Amount (mg) - with info icon and tooltip
  2. Diluent Volume (mL) - with info icon and tooltip
  3. Desired Dose (mcg) - with info icon and tooltip

- **Input Features**:
  - Proper label associations
  - Placeholder text with examples
  - Min/max/step attributes for validation
  - Input mode hints for mobile keyboards
  - Warning divs for inline validation messages
  - Unit labels (mg, mL, mcg)

- **Reset Button**: Secondary button style to clear all inputs

##### Results Section
- **Six Result Cards** in a grid:
  1. Total Concentration (mg/mL)
  2. Concentration (mcg/mL)
  3. Per 0.1 mL (mcg)
  4. Injection Volume (mL)
  5. Syringe Units (units)
  6. Total Doses (doses)

- **Result Card Features**:
  - Info icon with tooltip for each result
  - Result value display (shows "—" when no calculation)
  - Unit label
  - Accessible tooltip system

- **Explanatory Text**: Dynamic text that interprets results for the user

#### 3. Disclaimer Section (`<footer>`)
- Legal disclaimer in small font
- Research-only emphasis
- Liability statement

### Accessibility Features

1. **ARIA Labels**: All interactive elements have proper aria-labels
2. **Semantic HTML**: Uses `<header>`, `<main>`, `<section>`, `<footer>`
3. **Form Labels**: All inputs properly associated with labels
4. **Tooltips**: Accessible tooltip system with role="tooltip"
5. **Keyboard Navigation**: All interactive elements are keyboard accessible

### Responsive Design

- Container uses max-width for desktop
- Grid layout adapts to mobile/tablet/desktop
- Input fields stack vertically on mobile
- Results grid becomes 2-column on tablet, 3-column on desktop

### Input Validation Attributes

- **Peptide Amount**: min="0.1", max="100", step="0.1"
- **Diluent Volume**: min="0.1", max="10", step="0.1"
- **Desired Dose**: min="1", max="10000", step="1"

### Tooltip System

- Info icons trigger tooltips on hover/focus
- Tooltips positioned relative to icons
- Accessible via keyboard navigation
- Mobile-friendly touch interactions

### Next Steps

Ready for Phase 4: CSS styling to match Vici Peptides branding exactly.

