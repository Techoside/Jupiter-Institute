import React, { useState } from "react";
import "../styles/EquationToolbar.css";

const EquationToolbar = ({ type = "math", onInsert }) => {
  const [activeCategory, setActiveCategory] = useState(null);

  const mathSymbols = {
    basic: {
      title: "Basic Operations",
      items: [
        { label: "Fraction", latex: "\\frac{a}{b}", display: "a/b" },
        { label: "Square Root", latex: "\\sqrt{x}", display: "√x" },
        { label: "nth Root", latex: "\\sqrt[n]{x}", display: "ⁿ√x" },
        { label: "Power", latex: "x^{n}", display: "xⁿ" },
        { label: "Subscript", latex: "x_{n}", display: "xₙ" },
        { label: "Sum", latex: "\\sum_{i=1}^{n}", display: "∑" },
        { label: "Integral", latex: "\\int_{a}^{b}", display: "∫" },
        { label: "Limit", latex: "\\lim_{x \\to \\infty}", display: "lim" },
      ],
    },
    greek: {
      title: "Greek Letters",
      items: [
        { label: "Alpha", latex: "\\alpha", display: "α" },
        { label: "Beta", latex: "\\beta", display: "β" },
        { label: "Gamma", latex: "\\gamma", display: "γ" },
        { label: "Delta", latex: "\\delta", display: "δ" },
        { label: "Epsilon", latex: "\\epsilon", display: "ε" },
        { label: "Theta", latex: "\\theta", display: "θ" },
        { label: "Lambda", latex: "\\lambda", display: "λ" },
        { label: "Pi", latex: "\\pi", display: "π" },
        { label: "Sigma", latex: "\\sigma", display: "σ" },
        { label: "Omega", latex: "\\omega", display: "ω" },
      ],
    },
    operators: {
      title: "Operators & Relations",
      items: [
        { label: "Plus-Minus", latex: "\\pm", display: "±" },
        { label: "Times", latex: "\\times", display: "×" },
        { label: "Divide", latex: "\\div", display: "÷" },
        { label: "Not Equal", latex: "\\neq", display: "≠" },
        { label: "Less Equal", latex: "\\leq", display: "≤" },
        { label: "Greater Equal", latex: "\\geq", display: "≥" },
        { label: "Approx", latex: "\\approx", display: "≈" },
        { label: "Infinity", latex: "\\infty", display: "∞" },
      ],
    },
    geometry: {
      title: "Geometry & Trig",
      items: [
        { label: "Angle", latex: "\\angle", display: "∠" },
        { label: "Degree", latex: "^{\\circ}", display: "°" },
        { label: "Sine", latex: "\\sin", display: "sin" },
        { label: "Cosine", latex: "\\cos", display: "cos" },
        { label: "Tangent", latex: "\\tan", display: "tan" },
        { label: "Perpendicular", latex: "\\perp", display: "⊥" },
        { label: "Parallel", latex: "\\parallel", display: "∥" },
        { label: "Triangle", latex: "\\triangle", display: "△" },
      ],
    },
  };

  const chemistrySymbols = {
    elements: {
      title: "Common Elements",
      items: [
        { label: "Hydrogen", latex: "\\ce{H}", display: "H" },
        { label: "Oxygen", latex: "\\ce{O}", display: "O" },
        { label: "Carbon", latex: "\\ce{C}", display: "C" },
        { label: "Nitrogen", latex: "\\ce{N}", display: "N" },
        { label: "Sodium", latex: "\\ce{Na}", display: "Na" },
        { label: "Chlorine", latex: "\\ce{Cl}", display: "Cl" },
        { label: "Calcium", latex: "\\ce{Ca}", display: "Ca" },
        { label: "Iron", latex: "\\ce{Fe}", display: "Fe" },
      ],
    },
    compounds: {
      title: "Common Compounds",
      items: [
        { label: "Water", latex: "\\ce{H2O}", display: "H₂O" },
        { label: "Carbon Dioxide", latex: "\\ce{CO2}", display: "CO₂" },
        { label: "Ammonia", latex: "\\ce{NH3}", display: "NH₃" },
        { label: "Methane", latex: "\\ce{CH4}", display: "CH₄" },
        { label: "Sulfuric Acid", latex: "\\ce{H2SO4}", display: "H₂SO₄" },
        { label: "Sodium Chloride", latex: "\\ce{NaCl}", display: "NaCl" },
        { label: "Hydrochloric Acid", latex: "\\ce{HCl}", display: "HCl" },
        { label: "Oxygen Gas", latex: "\\ce{O2}", display: "O₂" },
      ],
    },
    reactions: {
      title: "Reaction Arrows",
      items: [
        { label: "Forward", latex: "\\ce{->}", display: "→" },
        { label: "Reversible", latex: "\\ce{<=>}", display: "⇌" },
        { label: "Equilibrium", latex: "\\ce{<->}", display: "↔" },
        { label: "Forward Over", latex: "\\ce{->[H2O]}", display: "→[H₂O]" },
        {
          label: "Reversible Over",
          latex: "\\ce{<=>[Heat]}",
          display: "⇌[Heat]",
        },
      ],
    },
    states: {
      title: "States & Charges",
      items: [
        { label: "Gas", latex: "\\ce{(g)}", display: "(g)" },
        { label: "Liquid", latex: "\\ce{(l)}", display: "(l)" },
        { label: "Solid", latex: "\\ce{(s)}", display: "(s)" },
        { label: "Aqueous", latex: "\\ce{(aq)}", display: "(aq)" },
        { label: "Plus Charge", latex: "\\ce{^+}", display: "⁺" },
        { label: "Minus Charge", latex: "\\ce{^-}", display: "⁻" },
        { label: "2+ Charge", latex: "\\ce{^2+}", display: "²⁺" },
        { label: "2- Charge", latex: "\\ce{^2-}", display: "²⁻" },
      ],
    },
    organic: {
      title: "Organic Chemistry",
      items: [
        { label: "Benzene", latex: "\\ce{C6H6}", display: "C₆H₆" },
        { label: "Ethanol", latex: "\\ce{C2H5OH}", display: "C₂H₅OH" },
        { label: "Acetic Acid", latex: "\\ce{CH3COOH}", display: "CH₃COOH" },
        { label: "Bond", latex: "\\ce{-}", display: "-" },
        { label: "Double Bond", latex: "\\ce{=}", display: "=" },
        { label: "Triple Bond", latex: "\\ce{#}", display: "≡" },
      ],
    },
    thermodynamics: {
      title: "Thermodynamics",
      items: [
        { label: "Delta", latex: "\\Delta", display: "Δ" },
        { label: "Delta H", latex: "\\Delta H", display: "ΔH" },
        { label: "Delta G", latex: "\\Delta G", display: "ΔG" },
        { label: "Delta S", latex: "\\Delta S", display: "ΔS" },
        { label: "Heat", latex: "\\ce{->[Heat]}", display: "→[Heat]" },
        { label: "Pressure", latex: "\\ce{->[P]}", display: "→[P]" },
      ],
    },
  };

  const symbols = type === "math" ? mathSymbols : chemistrySymbols;

  const toggleCategory = (category) => {
    setActiveCategory(activeCategory === category ? null : category);
  };

  const handleInsert = (latex) => {
    if (onInsert) {
      onInsert(latex);
    }
  };

  return (
    <div className={`equation-toolbar ${type}-toolbar`}>
      <div className="toolbar-header">
        <h3>{type === "math" ? "🔢 Math Symbols" : "🧪 Chemistry Symbols"}</h3>
        <p className="toolbar-hint">
          Click any symbol to insert it at cursor position
        </p>
      </div>

      <div className="toolbar-categories">
        {Object.entries(symbols).map(([key, category]) => (
          <div key={key} className="toolbar-category">
            <button
              className={`category-header ${
                activeCategory === key ? "active" : ""
              }`}
              onClick={() => toggleCategory(key)}
            >
              <span>{category.title}</span>
              <span className="toggle-icon">
                {activeCategory === key ? "▼" : "▶"}
              </span>
            </button>

            {activeCategory === key && (
              <div className="category-items">
                {category.items.map((item, index) => (
                  <button
                    key={index}
                    className="symbol-button"
                    onClick={() => handleInsert(item.latex)}
                    title={item.label}
                  >
                    <span className="symbol-display">{item.display}</span>
                    <span className="symbol-label">{item.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default EquationToolbar;
