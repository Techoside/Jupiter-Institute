import React from "react";
import { InlineMath, BlockMath } from "react-katex";
import "katex/dist/katex.min.css";

// Import mhchem extension for chemistry
import "katex/dist/contrib/mhchem.min.js";

const EquationRenderer = ({ latex, displayMode = false, className = "" }) => {
  if (!latex) return null;

  try {
    const options = {
      strict: false,
      trust: true,
      throwOnError: false,
    };

    if (displayMode) {
      return <BlockMath math={latex} errorColor="#cc0000" {...options} />;
    }
    return <InlineMath math={latex} errorColor="#cc0000" {...options} />;
  } catch (error) {
    console.error("KaTeX rendering error:", error);
    return (
      <span className="equation-error" style={{ color: "red" }}>
        Error: {latex}
      </span>
    );
  }
};

export default EquationRenderer;
