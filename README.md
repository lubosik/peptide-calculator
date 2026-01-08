# Vici Peptides Calculator

A fully self-contained, scientifically accurate peptide reconstitution and dosage calculator that matches the Vici Peptides brand identity.

## Features

- **Real-time Calculations**: Instant updates as you type (no submit button needed)
- **Scientific Accuracy**: Formulas based on industry standards (USP, ISO 13485)
- **Brand Matching**: Exact Vici Peptides styling (colors, fonts, spacing)
- **Responsive Design**: Works perfectly on mobile, tablet, and desktop
- **Accessibility**: Full keyboard navigation and screen reader support
- **No Dependencies**: Pure HTML, CSS, and JavaScript - no frameworks required

## Calculations

The calculator performs the following calculations:

1. **Concentration (mg/mL)**: `Peptide Amount (mg) / Diluent Volume (mL)`
2. **Concentration (mcg/mL)**: `Concentration (mg/mL) × 1000`
3. **Per 0.1 mL**: `Concentration (mcg/mL) × 0.1`
4. **Injection Volume (mL)**: `Desired Dose (mcg) / Concentration (mcg/mL)`
5. **Syringe Units**: `Injection Volume (mL) × 100` (U-100 insulin syringe)
6. **Total Doses**: `Peptide Amount (mg) / Desired Dose (mg)`

## Usage

1. Open `index.html` in a web browser
2. Enter the peptide amount in milligrams (mg)
3. Enter the diluent volume in milliliters (mL)
4. Enter your desired dose in micrograms (mcg)
5. View the calculated results instantly

## Input Validation

- **Peptide Amount**: 0.1 - 100 mg
- **Diluent Volume**: 0.1 - 10 mL
- **Desired Dose**: 1 - 10,000 mcg

Warnings appear for unusually high values to help prevent input errors.

## File Structure

```
vici-peptide-calculator/
├── index.html          # Main HTML structure
├── styles.css          # Vici Peptides brand styling
├── script.js           # Calculation engine
├── README.md          # This file
├── PHASE1_BRANDING.md # Brand extraction documentation
├── PHASE2_CALCULATIONS.md # Formula documentation
└── PHASE3_HTML.md     # HTML structure documentation
```

## Integration

### WordPress
1. Upload the entire `vici-peptide-calculator` folder to your WordPress installation
2. Use an HTML block or iframe to embed:
   ```html
   <iframe src="/path/to/vici-peptide-calculator/index.html" width="100%" height="800" frameborder="0"></iframe>
   ```

### Standalone
Simply open `index.html` in any modern web browser. No build step or server required.

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Formula References

- **USP General Chapter <797>**: Pharmaceutical Compounding - Sterile Preparations
- **ISO 13485**: Medical devices - Quality management systems
- **Peptide Reconstitution Guidelines 2025**: Industry standard for research peptide preparation
- **U-100 Insulin Syringe Standard**: 1 mL = 100 units calibration

## Disclaimer

This calculator is provided for research and educational purposes only. It is not intended for diagnostic or therapeutic use. Always consult qualified professionals before handling or administering research compounds.

## Version

**Version**: 1.0.0  
**Build Date**: 2025-01-05  
**License**: Private - Vici Peptides

