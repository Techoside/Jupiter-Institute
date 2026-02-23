import React, { useState } from "react";

/**
 * Chemistry Toolbar component for inserting common chemical symbols, equations, and notations
 * @param {Object} props
 * @param {Function} props.onInsert - Callback function when a symbol is clicked
 * @param {string} props.className - Additional CSS classes
 */
const ChemistryToolbar = ({ onInsert, className = "" }) => {
  const [expandedCategories, setExpandedCategories] = useState({
    elements: true,
    reactions: false,
    bonds: false,
    states: false,
    organic: false,
    thermodynamics: false,
    equilibrium: false,
    acids: false,
  });

  const toggleCategory = (category) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [category]: !prev[category],
    }));
  };

  const chemistrySymbols = {
    elements: {
      title: "Common Elements & Ions",
      symbols: [
        { symbol: "\\ce{H2O}", display: "H₂O", description: "Water" },
        { symbol: "\\ce{O2}", display: "O₂", description: "Oxygen gas" },
        { symbol: "\\ce{H2}", display: "H₂", description: "Hydrogen gas" },
        { symbol: "\\ce{N2}", display: "N₂", description: "Nitrogen gas" },
        { symbol: "\\ce{CO2}", display: "CO₂", description: "Carbon dioxide" },
        { symbol: "\\ce{NH3}", display: "NH₃", description: "Ammonia" },
        { symbol: "\\ce{CH4}", display: "CH₄", description: "Methane" },
        {
          symbol: "\\ce{NaCl}",
          display: "NaCl",
          description: "Sodium chloride",
        },
        { symbol: "\\ce{H+}", display: "H⁺", description: "Hydrogen ion" },
        { symbol: "\\ce{OH-}", display: "OH⁻", description: "Hydroxide ion" },
        { symbol: "\\ce{Na+}", display: "Na⁺", description: "Sodium ion" },
        { symbol: "\\ce{Cl-}", display: "Cl⁻", description: "Chloride ion" },
        {
          symbol: "\\ce{SO4^2-}",
          display: "SO₄²⁻",
          description: "Sulfate ion",
        },
        { symbol: "\\ce{NO3-}", display: "NO₃⁻", description: "Nitrate ion" },
        { symbol: "\\ce{NH4+}", display: "NH₄⁺", description: "Ammonium ion" },
        {
          symbol: "\\ce{CO3^2-}",
          display: "CO₃²⁻",
          description: "Carbonate ion",
        },
      ],
    },
    reactions: {
      title: "Reaction Arrows & Symbols",
      symbols: [
        { symbol: "\\ce{->}", display: "→", description: "Reaction arrow" },
        { symbol: "\\ce{<->}", display: "⇌", description: "Equilibrium arrow" },
        { symbol: "\\ce{<=>}", display: "⇔", description: "Resonance arrow" },
        { symbol: "\\ce{<<=>}", display: "⟸", description: "Left equilibrium" },
        {
          symbol: "\\ce{A + B -> C + D}",
          display: "A + B → C + D",
          description: "Basic reaction",
        },
        {
          symbol: "\\xrightarrow{\\text{heat}}",
          display: "→(heat)",
          description: "Reaction with condition",
        },
        {
          symbol: "\\xrightarrow[\\text{catalyst}]{\\text{heat}}",
          display: "→conditions",
          description: "Reaction with conditions",
        },
        { symbol: "\\ce{^{heat}}", display: "Δ", description: "Delta (heat)" },
        { symbol: "(g)", display: "(g)", description: "Gas state" },
        { symbol: "(l)", display: "(l)", description: "Liquid state" },
        { symbol: "(s)", display: "(s)", description: "Solid state" },
        { symbol: "(aq)", display: "(aq)", description: "Aqueous state" },
      ],
    },
    bonds: {
      title: "Bonds & Structures",
      symbols: [
        { symbol: "\\ce{-}", display: "−", description: "Single bond" },
        { symbol: "\\ce{=}", display: "=", description: "Double bond" },
        { symbol: "\\ce{#}", display: "≡", description: "Triple bond" },
        { symbol: "\\cdot", display: "·", description: "Electron dot" },
        { symbol: "\\ce{...}", display: "⋯", description: "Hydrogen bond" },
        { symbol: "\\leftrightarrow", display: "↔", description: "Resonance" },
        {
          symbol: "\\ce{[]}",
          display: "[ ]",
          description: "Coordination brackets",
        },
        {
          symbol: "\\ce{()}",
          display: "( )",
          description: "Grouping brackets",
        },
      ],
    },
    states: {
      title: "States & Conditions",
      symbols: [
        { symbol: "\\Delta", display: "Δ", description: "Heat/Change" },
        { symbol: "h\\nu", display: "hν", description: "Light/Photon energy" },
        { symbol: "P", display: "P", description: "Pressure" },
        { symbol: "T", display: "T", description: "Temperature" },
        { symbol: "\\uparrow", display: "↑", description: "Gas evolution" },
        { symbol: "\\downarrow", display: "↓", description: "Precipitate" },
        {
          symbol: "\\rightleftharpoons",
          display: "⇌",
          description: "Equilibrium",
        },
      ],
    },
    organic: {
      title: "Organic Chemistry",
      symbols: [
        { symbol: "\\ce{C6H6}", display: "C₆H₆", description: "Benzene" },
        { symbol: "\\ce{CH3-}", display: "CH₃−", description: "Methyl group" },
        { symbol: "\\ce{-OH}", display: "−OH", description: "Hydroxyl group" },
        {
          symbol: "\\ce{-COOH}",
          display: "−COOH",
          description: "Carboxyl group",
        },
        { symbol: "\\ce{-NH2}", display: "−NH₂", description: "Amino group" },
        {
          symbol: "\\ce{-CHO}",
          display: "−CHO",
          description: "Aldehyde group",
        },
        { symbol: "\\ce{C=O}", display: "C=O", description: "Carbonyl group" },
        { symbol: "\\ce{-C#N}", display: "−C≡N", description: "Nitrile group" },
        {
          symbol: "\\ce{R-}",
          display: "R−",
          description: "Alkyl group (generic)",
        },
        { symbol: "\\ce{Ar-}", display: "Ar−", description: "Aryl group" },
        { symbol: "\\ce{Ph-}", display: "Ph−", description: "Phenyl group" },
      ],
    },
    thermodynamics: {
      title: "Thermodynamics & Energy",
      symbols: [
        { symbol: "\\Delta H", display: "ΔH", description: "Enthalpy change" },
        { symbol: "\\Delta S", display: "ΔS", description: "Entropy change" },
        {
          symbol: "\\Delta G",
          display: "ΔG",
          description: "Gibbs free energy",
        },
        {
          symbol: "\\Delta U",
          display: "ΔU",
          description: "Internal energy change",
        },
        {
          symbol: "\\Delta H^\\circ",
          display: "ΔH°",
          description: "Standard enthalpy",
        },
        {
          symbol: "\\Delta G^\\circ",
          display: "ΔG°",
          description: "Standard Gibbs energy",
        },
        {
          symbol: "K_p",
          display: "Kₚ",
          description: "Equilibrium constant (pressure)",
        },
        {
          symbol: "K_c",
          display: "Kc",
          description: "Equilibrium constant (concentration)",
        },
        {
          symbol: "E^\\circ",
          display: "E°",
          description: "Standard electrode potential",
        },
        { symbol: "E_{cell}", display: "Ecell", description: "Cell potential" },
      ],
    },
    equilibrium: {
      title: "Equilibrium & Kinetics",
      symbols: [
        {
          symbol: "K_{eq}",
          display: "Keq",
          description: "Equilibrium constant",
        },
        {
          symbol: "K_a",
          display: "Ka",
          description: "Acid dissociation constant",
        },
        {
          symbol: "K_b",
          display: "Kb",
          description: "Base dissociation constant",
        },
        {
          symbol: "K_w",
          display: "Kw",
          description: "Water dissociation constant",
        },
        { symbol: "K_{sp}", display: "Ksp", description: "Solubility product" },
        { symbol: "k", display: "k", description: "Rate constant" },
        {
          symbol: "[\\ce{A}]",
          display: "[A]",
          description: "Concentration of A",
        },
        { symbol: "\\text{pH}", display: "pH", description: "pH value" },
        { symbol: "\\text{pOH}", display: "pOH", description: "pOH value" },
        { symbol: "pK_a", display: "pKa", description: "Negative log of Ka" },
      ],
    },
    acids: {
      title: "Acids, Bases & Salts",
      symbols: [
        {
          symbol: "\\ce{HCl}",
          display: "HCl",
          description: "Hydrochloric acid",
        },
        {
          symbol: "\\ce{H2SO4}",
          display: "H₂SO₄",
          description: "Sulfuric acid",
        },
        { symbol: "\\ce{HNO3}", display: "HNO₃", description: "Nitric acid" },
        {
          symbol: "\\ce{CH3COOH}",
          display: "CH₃COOH",
          description: "Acetic acid",
        },
        {
          symbol: "\\ce{NaOH}",
          display: "NaOH",
          description: "Sodium hydroxide",
        },
        {
          symbol: "\\ce{KOH}",
          display: "KOH",
          description: "Potassium hydroxide",
        },
        {
          symbol: "\\ce{Ca(OH)2}",
          display: "Ca(OH)₂",
          description: "Calcium hydroxide",
        },
        {
          symbol: "\\ce{H3PO4}",
          display: "H₃PO₄",
          description: "Phosphoric acid",
        },
        {
          symbol: "\\ce{NH4Cl}",
          display: "NH₄Cl",
          description: "Ammonium chloride",
        },
        {
          symbol: "\\ce{CaCO3}",
          display: "CaCO₃",
          description: "Calcium carbonate",
        },
      ],
    },
  };

  const handleSymbolClick = (symbolCode) => {
    if (onInsert) {
      onInsert(symbolCode);
    }
  };

  return (
    <div className={`chemistry-toolbar ${className}`}>
      <div className="toolbar-info">
        <p style={{ margin: "0 0 10px 0", fontSize: "13px", color: "#666" }}>
          <strong>💡 How to use:</strong> Click symbols to insert (e.g., H₂O
          inserts \ce{"{"}H2O{"}"}) → Select the inserted text → Click "Inline
          Math" button above to wrap with \( \) → Preview to see rendered
          equation!
        </p>
      </div>
      {Object.entries(chemistrySymbols).map(([categoryKey, category]) => (
        <div key={categoryKey} className="chemistry-category">
          <div
            className="chemistry-category-header"
            onClick={() => toggleCategory(categoryKey)}
          >
            <span>{category.title}</span>
            <span
              className={`chemistry-category-toggle ${
                expandedCategories[categoryKey] ? "expanded" : ""
              }`}
            >
              ▼
            </span>
          </div>
          {expandedCategories[categoryKey] && (
            <div className="chemistry-category-content">
              {category.symbols.map((item, index) => (
                <button
                  key={index}
                  className="chemistry-button"
                  onClick={() => handleSymbolClick(item.symbol)}
                  title={`${item.description} - ${item.symbol}`}
                  type="button"
                >
                  {item.display}
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default ChemistryToolbar;
