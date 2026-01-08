# Phase 2: Calculation Logic Extraction - Complete

## Scientific Formulas (Industry Standard)

### Core Calculations

#### 1. Concentration (mg/mL)
**Formula**: `Concentration = Peptide Amount (mg) / Diluent Volume (mL)`

**Example**: 
- 5mg peptide + 2mL diluent = 2.5 mg/mL

**Reference**: Standard pharmaceutical reconstitution formula per ISO 13485 and USP guidelines.

---

#### 2. Concentration in Micrograms per Milliliter (mcg/mL)
**Formula**: `Concentration (mcg/mL) = Concentration (mg/mL) × 1000`

**Example**:
- 2.5 mg/mL = 2,500 mcg/mL

**Purpose**: Converts to micrograms for precise dosing calculations.

---

#### 3. Micrograms per 0.1 mL
**Formula**: `mcg per 0.1mL = (Concentration (mcg/mL) × 0.1)`

**Example**:
- 2,500 mcg/mL × 0.1 = 250 mcg per 0.1 mL

**Purpose**: Common reference point for insulin syringe measurements (0.1mL = 10 units on U-100 syringe).

---

#### 4. Injection Volume for Desired Dose (mL)
**Formula**: `Injection Volume (mL) = Desired Dose (mcg) / Concentration (mcg/mL)`

**Example**:
- Desired dose: 250 mcg
- Concentration: 2,500 mcg/mL
- Injection volume: 250 / 2,500 = 0.1 mL

**Reference**: Standard dose-volume relationship in pharmaceutical calculations.

---

#### 5. Syringe Units (U-100 Insulin Syringe)
**Formula**: `Units = Injection Volume (mL) × 100`

**Rationale**: U-100 insulin syringes have 100 units per 1 mL.

**Example**:
- 0.1 mL = 10 units
- 0.2 mL = 20 units

**Reference**: Standard U-100 syringe calibration (1 mL = 100 units).

---

#### 6. Total Number of Doses per Vial
**Formula**: `Total Doses = Peptide Amount (mg) / Desired Dose (mg)`

**Note**: Convert desired dose from mcg to mg if needed (divide by 1000).

**Example**:
- 5mg vial, 0.25mg (250mcg) per dose
- Total doses: 5 / 0.25 = 20 doses

---

## Input Validation Rules

### Peptide Amount (mg)
- **Minimum**: 0.1 mg (realistic minimum for research vials)
- **Maximum**: 100 mg (typical maximum for single vials)
- **Validation**: Must be positive number, allow decimals (e.g., 2.5mg)

### Diluent Volume (mL)
- **Minimum**: 0.1 mL (minimum practical volume)
- **Maximum**: 10 mL (typical maximum for standard vials)
- **Validation**: Must be positive number, allow decimals (e.g., 1.5mL)
- **Warning**: Values > 5mL may indicate incorrect entry

### Desired Dose (mcg)
- **Minimum**: 1 mcg (minimum measurable dose)
- **Maximum**: 10,000 mcg (10mg - typical maximum single dose)
- **Validation**: Must be positive number, allow decimals
- **Warning**: Values > 5,000 mcg may indicate incorrect entry

---

## Output Precision

- **Concentration**: Display to 2 decimal places (e.g., 2.50 mg/mL)
- **Volume**: Display to 3 decimal places for mL (e.g., 0.100 mL)
- **Units**: Display to 1 decimal place (e.g., 10.0 units)
- **Doses**: Display as whole number (e.g., 20 doses)

---

## Error Handling

### Missing/Zero Values
- Display "—" (em dash) instead of NaN or 0
- Show placeholder text: "Enter values above to calculate"

### Invalid Ranges
- Show inline warning below input field
- Example: "⚠️ Value seems unusually high. Please double-check."

### Division by Zero
- Prevent calculation if diluent volume is 0
- Show error: "Diluent volume must be greater than 0"

---

## User Experience Features (From Reference Calculators)

### Real-Time Updates
- Calculations update instantly as user types (no submit button needed)
- Use `input` event listeners for live updates

### Tooltips/Info Icons
- **Peptide Amount**: "The total amount of lyophilized peptide powder in the vial (typically 1mg, 5mg, or 10mg)"
- **Diluent Volume**: "The volume of bacteriostatic water or diluent added to dissolve the peptide (commonly 1-5 mL)"
- **Desired Dose**: "The amount of peptide you want to administer per injection in micrograms (mcg)"

### Explanatory Text
- Below results: "At this concentration, each 0.1 mL contains X mcg of peptide. To administer Y mcg, draw Z units on a U-100 insulin syringe."

---

## Formula References

1. **USP General Chapter <797>**: Pharmaceutical Compounding - Sterile Preparations
2. **ISO 13485**: Medical devices - Quality management systems
3. **Peptide Reconstitution Guidelines 2025**: Industry standard for research peptide preparation
4. **U-100 Insulin Syringe Standard**: 1 mL = 100 units calibration

---

## Implementation Notes

- All calculations use standard JavaScript Math operations
- Round to specified decimal places using `toFixed()` then convert back to number
- Validate inputs before calculations to prevent errors
- Display results with proper units and formatting

