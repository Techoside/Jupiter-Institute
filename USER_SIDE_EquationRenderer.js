/**
 * USER SIDE - EquationRenderer Component
 *
 * This component renders mathematical and chemical equations using KaTeX with mhchem support.
 * Copy this file to your user-side project and use it to display chemistry equations.
 *
 * SETUP REQUIRED:
 * 1. Add to your HTML <head>:
 *    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css" />
 *    <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/contrib/mhchem.min.js"></script>
 *
 * 2. Install packages:
 *    npm install react-katex katex
 *
 * USAGE EXAMPLES:
 *
 * // Chemistry equation (inline)
 * <EquationRenderer latex="\ce{H2O}" />
 *
 * // Chemistry reaction (block/display mode)
 * <EquationRenderer latex="\ce{2H2 + O2 -> 2H2O}" displayMode={true} />
 *
 * // Math equation
 * <EquationRenderer latex="\frac{a}{b}" displayMode={false} />
 *
 * // In a question component
 * <EquationRenderer latex={question.questionEng} displayMode={false} />
 */

import React from "react";
import { InlineMath, BlockMath } from "react-katex";
import "katex/dist/katex.min.css";

// Import mhchem extension for chemistry equations
import "katex/dist/contrib/mhchem.min.js";

const EquationRenderer = ({ latex, displayMode = false, className = "" }) => {
  // Return null if no content provided
  if (!latex) return null;

  try {
    // Configure KaTeX options
    const options = {
      strict: false, // Allow flexible LaTeX syntax
      trust: true, // CRITICAL: Required for chemistry equations (mhchem)
      throwOnError: false, // Don't crash on errors, show them instead
    };

    // Render as block equation (centered, display style)
    if (displayMode) {
      return (
        <BlockMath
          math={latex}
          errorColor="#cc0000"
          className={className}
          {...options}
        />
      );
    }

    // Render as inline equation (within text)
    return (
      <InlineMath
        math={latex}
        errorColor="#cc0000"
        className={className}
        {...options}
      />
    );
  } catch (error) {
    // If rendering fails, show error message
    console.error("KaTeX rendering error:", error);
    return (
      <span className={`equation-error ${className}`} style={{ color: "red" }}>
        Error rendering equation: {latex}
      </span>
    );
  }
};

export default EquationRenderer;
