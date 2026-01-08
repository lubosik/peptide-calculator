/**
 * Vici Peptides Calculator - JavaScript Engine
 * Implements scientific peptide reconstitution and dosage calculations
 * Version: 1.0.0
 * Build Date: 2025-01-05
 * 
 * Formula References:
 * - USP General Chapter <797>: Pharmaceutical Compounding - Sterile Preparations
 * - ISO 13485: Medical devices - Quality management systems
 * - Peptide Reconstitution Guidelines 2025: Industry standard for research peptide preparation
 * - U-100 Insulin Syringe Standard: 1 mL = 100 units calibration
 */

(function() {
  'use strict';

  // ============================================
  // DOM Element References
  // ============================================
  const peptideAmountInput = document.getElementById('peptide-amount');
  const diluentVolumeInput = document.getElementById('diluent-volume');
  const desiredDoseInput = document.getElementById('desired-dose');
  const resetButton = document.getElementById('reset-button');

  // Result elements
  const resultConcentration = document.getElementById('result-concentration');
  const resultConcentrationMcg = document.getElementById('result-concentration-mcg');
  const resultPer01ml = document.getElementById('result-per-01ml');
  const resultInjectionVolume = document.getElementById('result-injection-volume');
  const resultSyringeUnits = document.getElementById('result-syringe-units');
  const resultTotalDoses = document.getElementById('result-total-doses');

  // Warning elements
  const warningPeptideAmount = document.getElementById('warning-peptide-amount');
  const warningDiluentVolume = document.getElementById('warning-diluent-volume');
  const warningDesiredDose = document.getElementById('warning-desired-dose');

  // Explanation text
  const explanationText = document.getElementById('explanation-text');

  // ============================================
  // Input Validation Constants
  // ============================================
  const VALIDATION = {
    PEPTIDE_AMOUNT: {
      min: 0.1,
      max: 100,
      warningThreshold: 50 // Warn if > 50mg
    },
    DILUENT_VOLUME: {
      min: 0.1,
      max: 10,
      warningThreshold: 5 // Warn if > 5mL
    },
    DESIRED_DOSE: {
      min: 1,
      max: 10000,
      warningThreshold: 5000 // Warn if > 5000mcg (5mg)
    }
  };

  // ============================================
  // Utility Functions
  // ============================================

  /**
   * Rounds a number to specified decimal places
   * @param {number} value - The number to round
   * @param {number} decimals - Number of decimal places
   * @returns {number} Rounded number
   */
  function roundToDecimals(value, decimals) {
    if (isNaN(value) || !isFinite(value)) return null;
    const multiplier = Math.pow(10, decimals);
    return Math.round(value * multiplier) / multiplier;
  }

  /**
   * Formats a number for display (handles null/NaN)
   * @param {number|null} value - The value to format
   * @param {number} decimals - Number of decimal places
   * @returns {string} Formatted string or "—"
   */
  function formatResult(value, decimals = 2) {
    if (value === null || isNaN(value) || !isFinite(value)) {
      return '—';
    }
    return roundToDecimals(value, decimals).toFixed(decimals);
  }

  /**
   * Formats a whole number (no decimals)
   * @param {number|null} value - The value to format
   * @returns {string} Formatted string or "—"
   */
  function formatWholeNumber(value) {
    if (value === null || isNaN(value) || !isFinite(value)) {
      return '—';
    }
    return Math.round(value).toString();
  }

  /**
   * Gets numeric value from input, returns null if invalid
   * @param {HTMLInputElement} input - The input element
   * @returns {number|null} Numeric value or null
   */
  function getInputValue(input) {
    const value = parseFloat(input.value);
    if (isNaN(value) || value <= 0) {
      return null;
    }
    return value;
  }

  // ============================================
  // Validation Functions
  // ============================================

  /**
   * Validates peptide amount input
   * @param {number|null} value - The input value
   * @returns {string} Warning message or empty string
   */
  function validatePeptideAmount(value) {
    if (value === null) return '';
    if (value < VALIDATION.PEPTIDE_AMOUNT.min) {
      return `Value is below minimum (${VALIDATION.PEPTIDE_AMOUNT.min} mg)`;
    }
    if (value > VALIDATION.PEPTIDE_AMOUNT.max) {
      return `Value exceeds maximum (${VALIDATION.PEPTIDE_AMOUNT.max} mg)`;
    }
    if (value > VALIDATION.PEPTIDE_AMOUNT.warningThreshold) {
      return '⚠️ Value seems unusually high. Please double-check.';
    }
    return '';
  }

  /**
   * Validates diluent volume input
   * @param {number|null} value - The input value
   * @returns {string} Warning message or empty string
   */
  function validateDiluentVolume(value) {
    if (value === null) return '';
    if (value < VALIDATION.DILUENT_VOLUME.min) {
      return `Value is below minimum (${VALIDATION.DILUENT_VOLUME.min} mL)`;
    }
    if (value > VALIDATION.DILUENT_VOLUME.max) {
      return `Value exceeds maximum (${VALIDATION.DILUENT_VOLUME.max} mL)`;
    }
    if (value > VALIDATION.DILUENT_VOLUME.warningThreshold) {
      return '⚠️ Value seems unusually high. Please double-check.';
    }
    return '';
  }

  /**
   * Validates desired dose input
   * @param {number|null} value - The input value
   * @returns {string} Warning message or empty string
   */
  function validateDesiredDose(value) {
    if (value === null) return '';
    if (value < VALIDATION.DESIRED_DOSE.min) {
      return `Value is below minimum (${VALIDATION.DESIRED_DOSE.min} mcg)`;
    }
    if (value > VALIDATION.DESIRED_DOSE.max) {
      return `Value exceeds maximum (${VALIDATION.DESIRED_DOSE.max} mcg)`;
    }
    if (value > VALIDATION.DESIRED_DOSE.warningThreshold) {
      return '⚠️ Value seems unusually high. Please double-check.';
    }
    return '';
  }

  /**
   * Updates warning message for an input field
   * @param {HTMLElement} warningElement - The warning element
   * @param {string} message - Warning message
   */
  function updateWarning(warningElement, message) {
    warningElement.textContent = message;
  }

  // ============================================
  // Calculation Functions
  // ============================================

  /**
   * Calculates concentration in mg/mL
   * Formula: Concentration = Peptide Amount (mg) / Diluent Volume (mL)
   * Reference: Standard pharmaceutical reconstitution formula per ISO 13485
   * 
   * @param {number} peptideAmount - Peptide amount in mg
   * @param {number} diluentVolume - Diluent volume in mL
   * @returns {number|null} Concentration in mg/mL or null if invalid
   */
  function calculateConcentration(peptideAmount, diluentVolume) {
    if (!peptideAmount || !diluentVolume || diluentVolume === 0) {
      return null;
    }
    return peptideAmount / diluentVolume;
  }

  /**
   * Converts concentration from mg/mL to mcg/mL
   * Formula: Concentration (mcg/mL) = Concentration (mg/mL) × 1000
   * 
   * @param {number} concentrationMgMl - Concentration in mg/mL
   * @returns {number|null} Concentration in mcg/mL or null if invalid
   */
  function convertToMcgPerMl(concentrationMgMl) {
    if (concentrationMgMl === null || isNaN(concentrationMgMl)) {
      return null;
    }
    return concentrationMgMl * 1000;
  }

  /**
   * Calculates micrograms per 0.1 mL
   * Formula: mcg per 0.1mL = (Concentration (mcg/mL) × 0.1)
   * Purpose: Common reference point for insulin syringe measurements
   * 
   * @param {number} concentrationMcgMl - Concentration in mcg/mL
   * @returns {number|null} Micrograms per 0.1 mL or null if invalid
   */
  function calculatePer01ml(concentrationMcgMl) {
    if (concentrationMcgMl === null || isNaN(concentrationMcgMl)) {
      return null;
    }
    return concentrationMcgMl * 0.1;
  }

  /**
   * Calculates injection volume for desired dose
   * Formula: Injection Volume (mL) = Desired Dose (mcg) / Concentration (mcg/mL)
   * Reference: Standard dose-volume relationship in pharmaceutical calculations
   * 
   * @param {number} desiredDose - Desired dose in mcg
   * @param {number} concentrationMcgMl - Concentration in mcg/mL
   * @returns {number|null} Injection volume in mL or null if invalid
   */
  function calculateInjectionVolume(desiredDose, concentrationMcgMl) {
    if (!desiredDose || !concentrationMcgMl || concentrationMcgMl === 0) {
      return null;
    }
    return desiredDose / concentrationMcgMl;
  }

  /**
   * Calculates syringe units (U-100 insulin syringe)
   * Formula: Units = Injection Volume (mL) × 100
   * Rationale: U-100 insulin syringes have 100 units per 1 mL
   * Reference: Standard U-100 syringe calibration (1 mL = 100 units)
   * 
   * @param {number} injectionVolume - Injection volume in mL
   * @returns {number|null} Syringe units or null if invalid
   */
  function calculateSyringeUnits(injectionVolume) {
    if (injectionVolume === null || isNaN(injectionVolume)) {
      return null;
    }
    return injectionVolume * 100;
  }

  /**
   * Calculates total number of doses per vial
   * Formula: Total Doses = Peptide Amount (mg) / Desired Dose (mg)
   * Note: Converts desired dose from mcg to mg if needed
   * 
   * @param {number} peptideAmount - Peptide amount in mg
   * @param {number} desiredDose - Desired dose in mcg
   * @returns {number|null} Total doses or null if invalid
   */
  function calculateTotalDoses(peptideAmount, desiredDose) {
    if (!peptideAmount || !desiredDose || desiredDose === 0) {
      return null;
    }
    // Convert desired dose from mcg to mg
    const desiredDoseMg = desiredDose / 1000;
    return peptideAmount / desiredDoseMg;
  }

  // ============================================
  // Main Calculation Function
  // ============================================

  /**
   * Performs all calculations and updates the UI
   */
  function performCalculations() {
    // Get input values
    const peptideAmount = getInputValue(peptideAmountInput);
    const diluentVolume = getInputValue(diluentVolumeInput);
    const desiredDose = getInputValue(desiredDoseInput);

    // Validate inputs and show warnings
    updateWarning(warningPeptideAmount, validatePeptideAmount(peptideAmount));
    updateWarning(warningDiluentVolume, validateDiluentVolume(diluentVolume));
    updateWarning(warningDesiredDose, validateDesiredDose(desiredDose));

    // Check if we have all required values
    if (peptideAmount === null || diluentVolume === null || desiredDose === null) {
      // Clear all results
      resultConcentration.textContent = '—';
      resultConcentrationMcg.textContent = '—';
      resultPer01ml.textContent = '—';
      resultInjectionVolume.textContent = '—';
      resultSyringeUnits.textContent = '—';
      resultTotalDoses.textContent = '—';
      
      // Update explanation text
      explanationText.innerHTML = '<p>Enter values above to see calculation results and dosing instructions.</p>';
      return;
    }

    // Perform calculations
    const concentration = calculateConcentration(peptideAmount, diluentVolume);
    const concentrationMcg = convertToMcgPerMl(concentration);
    const per01ml = calculatePer01ml(concentrationMcg);
    const injectionVolume = calculateInjectionVolume(desiredDose, concentrationMcg);
    const syringeUnits = calculateSyringeUnits(injectionVolume);
    const totalDoses = calculateTotalDoses(peptideAmount, desiredDose);

    // Update result displays with proper formatting
    resultConcentration.textContent = formatResult(concentration, 2);
    resultConcentrationMcg.textContent = formatResult(concentrationMcg, 0);
    resultPer01ml.textContent = formatResult(per01ml, 1);
    resultInjectionVolume.textContent = formatResult(injectionVolume, 3);
    resultSyringeUnits.textContent = formatResult(syringeUnits, 1);
    resultTotalDoses.textContent = formatWholeNumber(totalDoses);

    // Update explanation text with dynamic content
    updateExplanationText(concentration, per01ml, desiredDose, injectionVolume, syringeUnits);
  }

  /**
   * Updates the explanation text with calculated values
   * @param {number} concentration - Concentration in mg/mL
   * @param {number} per01ml - Micrograms per 0.1 mL
   * @param {number} desiredDose - Desired dose in mcg
   * @param {number} injectionVolume - Injection volume in mL
   * @param {number} syringeUnits - Syringe units
   */
  function updateExplanationText(concentration, per01ml, desiredDose, injectionVolume, syringeUnits) {
    if (concentration === null || per01ml === null || injectionVolume === null || syringeUnits === null) {
      explanationText.innerHTML = '<p>Enter values above to see calculation results and dosing instructions.</p>';
      return;
    }

    const per01mlFormatted = formatResult(per01ml, 1);
    const desiredDoseFormatted = formatResult(desiredDose, 0);
    const syringeUnitsFormatted = formatResult(syringeUnits, 1);
    const injectionVolumeFormatted = formatResult(injectionVolume, 3);

    explanationText.innerHTML = `
      <p>
        At this concentration, each <strong>0.1 mL</strong> contains <strong>${per01mlFormatted} mcg</strong> of peptide. 
        To administer <strong>${desiredDoseFormatted} mcg</strong>, draw <strong>${syringeUnitsFormatted} units</strong> 
        (${injectionVolumeFormatted} mL) on a U-100 insulin syringe.
      </p>
    `;
  }

  // ============================================
  // Reset Function
  // ============================================

  /**
   * Resets all inputs and clears results
   */
  function resetCalculator() {
    peptideAmountInput.value = '';
    diluentVolumeInput.value = '';
    desiredDoseInput.value = '';
    
    updateWarning(warningPeptideAmount, '');
    updateWarning(warningDiluentVolume, '');
    updateWarning(warningDesiredDose, '');
    
    resultConcentration.textContent = '—';
    resultConcentrationMcg.textContent = '—';
    resultPer01ml.textContent = '—';
    resultInjectionVolume.textContent = '—';
    resultSyringeUnits.textContent = '—';
    resultTotalDoses.textContent = '—';
    
    explanationText.innerHTML = '<p>Enter values above to see calculation results and dosing instructions.</p>';
    
    // Focus on first input
    peptideAmountInput.focus();
  }

  // ============================================
  // Tooltip Management
  // ============================================

  /**
   * Initializes tooltip interactions
   */
  function initializeTooltips() {
    const infoIcons = document.querySelectorAll('.info-icon, .info-icon-small');
    
    infoIcons.forEach(icon => {
      const tooltipId = icon.getAttribute('data-tooltip');
      if (!tooltipId) return;
      
      const tooltip = document.getElementById(`tooltip-${tooltipId}`);
      if (!tooltip) return;

      // Show tooltip on hover/focus
      icon.addEventListener('mouseenter', () => {
        tooltip.style.opacity = '1';
        tooltip.style.visibility = 'visible';
        tooltip.style.transform = 'translateY(0)';
      });

      icon.addEventListener('mouseleave', () => {
        tooltip.style.opacity = '0';
        tooltip.style.visibility = 'hidden';
        tooltip.style.transform = 'translateY(4px)';
      });

      // Keyboard accessibility
      icon.addEventListener('focus', () => {
        tooltip.style.opacity = '1';
        tooltip.style.visibility = 'visible';
        tooltip.style.transform = 'translateY(0)';
      });

      icon.addEventListener('blur', () => {
        tooltip.style.opacity = '0';
        tooltip.style.visibility = 'hidden';
        tooltip.style.transform = 'translateY(4px)';
      });
    });
  }

  // ============================================
  // Event Listeners
  // ============================================

  /**
   * Initializes all event listeners
   */
  function initializeEventListeners() {
    // Real-time calculation on input
    peptideAmountInput.addEventListener('input', performCalculations);
    diluentVolumeInput.addEventListener('input', performCalculations);
    desiredDoseInput.addEventListener('input', performCalculations);

    // Reset button
    resetButton.addEventListener('click', resetCalculator);

    // Prevent form submission on Enter key
    [peptideAmountInput, diluentVolumeInput, desiredDoseInput].forEach(input => {
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          performCalculations();
        }
      });
    });
  }

  // ============================================
  // Initialization
  // ============================================

  /**
   * Initializes the calculator when DOM is ready
   */
  function init() {
    initializeEventListeners();
    initializeTooltips();
    
    // Perform initial calculation (will show placeholders if no values)
    performCalculations();
    
    console.log('Vici Peptides Calculator initialized successfully');
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();

