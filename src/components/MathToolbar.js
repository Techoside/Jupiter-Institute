import React, { useState } from "react";

/**
 * Math Toolbar component for inserting common mathematical symbols and expressions
 * @param {Object} props
 * @param {Function} props.onInsert - Callback function when a symbol is clicked
 * @param {string} props.className - Additional CSS classes
 */
const MathToolbar = ({ onInsert, className = "" }) => {
  const [expandedCategories, setExpandedCategories] = useState({
    jeeImportant: true,
    basic: true,
    calculus: false,
    greek: false,
    greekUpper: false,
    symbols: false,
    advanced: false,
    trigonometry: false,
    hyperbolic: false,
    sets: false,
    logic: false,
    geometry: false,
    algebra: false,
    numberTheory: false,
    statistics: false,
    brackets: false,
    arrows: false,
    misc: false,
  });

  const toggleCategory = (category) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [category]: !prev[category],
    }));
  };

  const mathSymbols = {
    jeeImportant: {
      title: "⭐ Important Symbols for JEE",
      symbols: [
        { symbol: "\\frac{a}{b}", display: "a/b", description: "Fraction" },
        { symbol: "\\sqrt{x}", display: "√x", description: "Square root" },
        { symbol: "x^2", display: "x²", description: "Power/Square" },
        { symbol: "x_{n}", display: "xₙ", description: "Subscript" },
        { symbol: "\\pm", display: "±", description: "Plus/minus" },
        { symbol: "\\times", display: "×", description: "Times" },
        { symbol: "\\div", display: "÷", description: "Division" },
        { symbol: "\\cdot", display: "·", description: "Dot product" },
        { symbol: "=", display: "=", description: "Equals" },
        { symbol: "\\neq", display: "≠", description: "Not equal" },
        { symbol: "\\leq", display: "≤", description: "Less than or equal" },
        { symbol: "\\geq", display: "≥", description: "Greater than or equal" },
        { symbol: "\\approx", display: "≈", description: "Approximately" },
        { symbol: "\\infty", display: "∞", description: "Infinity" },
        { symbol: "\\pi", display: "π", description: "Pi" },
        { symbol: "\\theta", display: "θ", description: "Theta" },
        { symbol: "\\alpha", display: "α", description: "Alpha" },
        { symbol: "\\beta", display: "β", description: "Beta" },
        { symbol: "\\lambda", display: "λ", description: "Lambda" },
        { symbol: "\\omega", display: "ω", description: "Omega" },
        { symbol: "\\Delta", display: "Δ", description: "Delta (change)" },
        { symbol: "\\int", display: "∫", description: "Integral" },
        {
          symbol: "\\int_a^b",
          display: "∫ₐᵇ",
          description: "Definite integral",
        },
        { symbol: "\\sum_{i=1}^{n}", display: "Σ", description: "Summation" },
        { symbol: "\\lim_{x \\to 0}", display: "lim", description: "Limit" },
        { symbol: "\\frac{d}{dx}", display: "d/dx", description: "Derivative" },
        {
          symbol: "\\frac{dy}{dx}",
          display: "dy/dx",
          description: "Derivative dy/dx",
        },
        {
          symbol: "\\frac{\\partial}{\\partial x}",
          display: "∂/∂x",
          description: "Partial derivative",
        },
        { symbol: "\\sin", display: "sin", description: "Sine" },
        { symbol: "\\cos", display: "cos", description: "Cosine" },
        { symbol: "\\tan", display: "tan", description: "Tangent" },
        { symbol: "\\log", display: "log", description: "Logarithm" },
        { symbol: "\\ln", display: "ln", description: "Natural log" },
        { symbol: "e^x", display: "eˣ", description: "e to the x" },
        { symbol: "\\vec{v}", display: "v⃗", description: "Vector" },
        { symbol: "\\hat{i}", display: "î", description: "Unit vector i" },
        { symbol: "\\hat{j}", display: "ĵ", description: "Unit vector j" },
        { symbol: "\\hat{k}", display: "k̂", description: "Unit vector k" },
        { symbol: "\\angle", display: "∠", description: "Angle" },
        { symbol: "^\\circ", display: "°", description: "Degree" },
        { symbol: "\\parallel", display: "∥", description: "Parallel" },
        { symbol: "\\perp", display: "⊥", description: "Perpendicular" },
        { symbol: "\\in", display: "∈", description: "Element of" },
        { symbol: "\\cup", display: "∪", description: "Union" },
        { symbol: "\\cap", display: "∩", description: "Intersection" },
        { symbol: "\\Rightarrow", display: "⇒", description: "Implies" },
        {
          symbol: "\\Leftrightarrow",
          display: "⇔",
          description: "If and only if",
        },
        { symbol: "\\forall", display: "∀", description: "For all" },
        { symbol: "\\exists", display: "∃", description: "There exists" },
      ],
    },
    basic: {
      title: "Basic Operations",
      symbols: [
        { symbol: "x^2", display: "x²", description: "Superscript" },
        { symbol: "x^{n}", display: "xⁿ", description: "Power" },
        { symbol: "x_1", display: "x₁", description: "Subscript" },
        { symbol: "x_{n}", display: "xₙ", description: "Subscript n" },
        { symbol: "\\frac{a}{b}", display: "a/b", description: "Fraction" },
        { symbol: "\\sqrt{x}", display: "√x", description: "Square root" },
        { symbol: "\\sqrt[n]{x}", display: "ⁿ√x", description: "nth root" },
        { symbol: "\\sqrt[3]{x}", display: "³√x", description: "Cube root" },
        { symbol: "\\pm", display: "±", description: "Plus/minus" },
        { symbol: "\\mp", display: "∓", description: "Minus/plus" },
        { symbol: "\\times", display: "×", description: "Times" },
        { symbol: "\\div", display: "÷", description: "Division" },
        { symbol: "\\cdot", display: "·", description: "Dot product" },
        { symbol: "\\ast", display: "∗", description: "Asterisk operator" },
        { symbol: "\\star", display: "⋆", description: "Star operator" },
        { symbol: "\\circ", display: "∘", description: "Circle operator" },
        { symbol: "\\bullet", display: "•", description: "Bullet operator" },
        { symbol: "\\%", display: "%", description: "Percent" },
      ],
    },
    calculus: {
      title: "Calculus",
      symbols: [
        { symbol: "\\int", display: "∫", description: "Integral" },
        {
          symbol: "\\int_a^b",
          display: "∫ₐᵇ",
          description: "Definite integral",
        },
        { symbol: "\\int_0^1", display: "∫₀¹", description: "Integral 0 to 1" },
        { symbol: "\\iint", display: "∬", description: "Double integral" },
        { symbol: "\\iiint", display: "∭", description: "Triple integral" },
        { symbol: "\\oint", display: "∮", description: "Contour integral" },
        { symbol: "\\sum_{i=1}^{n}", display: "Σ", description: "Summation" },
        { symbol: "\\prod_{i=1}^{n}", display: "Π", description: "Product" },
        { symbol: "\\coprod", display: "∐", description: "Coproduct" },
        { symbol: "\\lim_{x \\to 0}", display: "lim", description: "Limit" },
        {
          symbol: "\\lim_{x \\to \\infty}",
          display: "lim∞",
          description: "Limit to infinity",
        },
        { symbol: "\\frac{d}{dx}", display: "d/dx", description: "Derivative" },
        {
          symbol: "\\frac{dy}{dx}",
          display: "dy/dx",
          description: "Derivative dy/dx",
        },
        {
          symbol: "\\frac{d^2y}{dx^2}",
          display: "d²y/dx²",
          description: "Second derivative",
        },
        {
          symbol: "\\frac{\\partial}{\\partial x}",
          display: "∂/∂x",
          description: "Partial derivative",
        },
        { symbol: "\\partial", display: "∂", description: "Partial symbol" },
        { symbol: "\\nabla", display: "∇", description: "Nabla/Gradient" },
        { symbol: "\\infty", display: "∞", description: "Infinity" },
        { symbol: "-\\infty", display: "-∞", description: "Negative infinity" },
        { symbol: "dx", display: "dx", description: "Differential dx" },
        { symbol: "dy", display: "dy", description: "Differential dy" },
      ],
    },
    greek: {
      title: "Greek Letters (lowercase)",
      symbols: [
        { symbol: "\\alpha", display: "α", description: "Alpha" },
        { symbol: "\\beta", display: "β", description: "Beta" },
        { symbol: "\\gamma", display: "γ", description: "Gamma" },
        { symbol: "\\delta", display: "δ", description: "Delta" },
        { symbol: "\\epsilon", display: "ε", description: "Epsilon" },
        { symbol: "\\varepsilon", display: "ϵ", description: "Var epsilon" },
        { symbol: "\\zeta", display: "ζ", description: "Zeta" },
        { symbol: "\\eta", display: "η", description: "Eta" },
        { symbol: "\\theta", display: "θ", description: "Theta" },
        { symbol: "\\vartheta", display: "ϑ", description: "Var theta" },
        { symbol: "\\iota", display: "ι", description: "Iota" },
        { symbol: "\\kappa", display: "κ", description: "Kappa" },
        { symbol: "\\lambda", display: "λ", description: "Lambda" },
        { symbol: "\\mu", display: "μ", description: "Mu" },
        { symbol: "\\nu", display: "ν", description: "Nu" },
        { symbol: "\\xi", display: "ξ", description: "Xi" },
        { symbol: "\\pi", display: "π", description: "Pi" },
        { symbol: "\\varpi", display: "ϖ", description: "Var pi" },
        { symbol: "\\rho", display: "ρ", description: "Rho" },
        { symbol: "\\varrho", display: "ϱ", description: "Var rho" },
        { symbol: "\\sigma", display: "σ", description: "Sigma" },
        { symbol: "\\varsigma", display: "ς", description: "Var sigma" },
        { symbol: "\\tau", display: "τ", description: "Tau" },
        { symbol: "\\upsilon", display: "υ", description: "Upsilon" },
        { symbol: "\\phi", display: "φ", description: "Phi" },
        { symbol: "\\varphi", display: "ϕ", description: "Var phi" },
        { symbol: "\\chi", display: "χ", description: "Chi" },
        { symbol: "\\psi", display: "ψ", description: "Psi" },
        { symbol: "\\omega", display: "ω", description: "Omega" },
      ],
    },
    greekUpper: {
      title: "Greek Letters (uppercase)",
      symbols: [
        { symbol: "\\Gamma", display: "Γ", description: "Gamma" },
        { symbol: "\\Delta", display: "Δ", description: "Delta" },
        { symbol: "\\Theta", display: "Θ", description: "Theta" },
        { symbol: "\\Lambda", display: "Λ", description: "Lambda" },
        { symbol: "\\Xi", display: "Ξ", description: "Xi" },
        { symbol: "\\Pi", display: "Π", description: "Pi" },
        { symbol: "\\Sigma", display: "Σ", description: "Sigma" },
        { symbol: "\\Upsilon", display: "Υ", description: "Upsilon" },
        { symbol: "\\Phi", display: "Φ", description: "Phi" },
        { symbol: "\\Psi", display: "Ψ", description: "Psi" },
        { symbol: "\\Omega", display: "Ω", description: "Omega" },
      ],
    },
    trigonometry: {
      title: "Trigonometry",
      symbols: [
        { symbol: "\\sin", display: "sin", description: "Sine" },
        { symbol: "\\cos", display: "cos", description: "Cosine" },
        { symbol: "\\tan", display: "tan", description: "Tangent" },
        { symbol: "\\cot", display: "cot", description: "Cotangent" },
        { symbol: "\\sec", display: "sec", description: "Secant" },
        { symbol: "\\csc", display: "csc", description: "Cosecant" },
        { symbol: "\\sin^{-1}", display: "sin⁻¹", description: "Inverse sine" },
        {
          symbol: "\\cos^{-1}",
          display: "cos⁻¹",
          description: "Inverse cosine",
        },
        {
          symbol: "\\tan^{-1}",
          display: "tan⁻¹",
          description: "Inverse tangent",
        },
        { symbol: "\\arcsin", display: "arcsin", description: "Arcsine" },
        { symbol: "\\arccos", display: "arccos", description: "Arccosine" },
        { symbol: "\\arctan", display: "arctan", description: "Arctangent" },
        { symbol: "\\sin^2", display: "sin²", description: "Sin squared" },
        { symbol: "\\cos^2", display: "cos²", description: "Cos squared" },
      ],
    },
    hyperbolic: {
      title: "Hyperbolic Functions",
      symbols: [
        { symbol: "\\sinh", display: "sinh", description: "Hyperbolic sine" },
        { symbol: "\\cosh", display: "cosh", description: "Hyperbolic cosine" },
        {
          symbol: "\\tanh",
          display: "tanh",
          description: "Hyperbolic tangent",
        },
        {
          symbol: "\\coth",
          display: "coth",
          description: "Hyperbolic cotangent",
        },
        { symbol: "\\sech", display: "sech", description: "Hyperbolic secant" },
        {
          symbol: "\\csch",
          display: "csch",
          description: "Hyperbolic cosecant",
        },
      ],
    },
    symbols: {
      title: "Symbols & Relations",
      symbols: [
        { symbol: "=", display: "=", description: "Equals" },
        { symbol: "\\neq", display: "≠", description: "Not equal" },
        { symbol: "\\equiv", display: "≡", description: "Equivalent" },
        { symbol: "\\not\\equiv", display: "≢", description: "Not equivalent" },
        { symbol: "\\approx", display: "≈", description: "Approximately" },
        { symbol: "\\cong", display: "≅", description: "Congruent" },
        { symbol: "\\simeq", display: "≃", description: "Similar or equal" },
        { symbol: "\\sim", display: "∼", description: "Similar to" },
        { symbol: "<", display: "<", description: "Less than" },
        { symbol: ">", display: ">", description: "Greater than" },
        { symbol: "\\leq", display: "≤", description: "Less than or equal" },
        { symbol: "\\geq", display: "≥", description: "Greater than or equal" },
        { symbol: "\\ll", display: "≪", description: "Much less than" },
        { symbol: "\\gg", display: "≫", description: "Much greater than" },
        { symbol: "\\prec", display: "≺", description: "Precedes" },
        { symbol: "\\succ", display: "≻", description: "Succeeds" },
        { symbol: "\\preceq", display: "⪯", description: "Precedes or equal" },
        { symbol: "\\succeq", display: "⪰", description: "Succeeds or equal" },
        { symbol: "\\propto", display: "∝", description: "Proportional to" },
        { symbol: "\\parallel", display: "∥", description: "Parallel" },
        { symbol: "\\perp", display: "⊥", description: "Perpendicular" },
        { symbol: "\\mid", display: "∣", description: "Divides" },
        { symbol: "\\nmid", display: "∤", description: "Does not divide" },
      ],
    },
    sets: {
      title: "Sets",
      symbols: [
        { symbol: "\\in", display: "∈", description: "Element of" },
        { symbol: "\\notin", display: "∉", description: "Not element of" },
        { symbol: "\\ni", display: "∋", description: "Contains" },
        { symbol: "\\subset", display: "⊂", description: "Subset" },
        { symbol: "\\supset", display: "⊃", description: "Superset" },
        { symbol: "\\subseteq", display: "⊆", description: "Subset or equal" },
        {
          symbol: "\\supseteq",
          display: "⊇",
          description: "Superset or equal",
        },
        { symbol: "\\nsubseteq", display: "⊈", description: "Not subset" },
        { symbol: "\\cup", display: "∪", description: "Union" },
        { symbol: "\\cap", display: "∩", description: "Intersection" },
        { symbol: "\\setminus", display: "∖", description: "Set minus" },
        { symbol: "\\emptyset", display: "∅", description: "Empty set" },
        {
          symbol: "\\varnothing",
          display: "∅",
          description: "Empty set (var)",
        },
        { symbol: "\\mathbb{R}", display: "ℝ", description: "Real numbers" },
        { symbol: "\\mathbb{N}", display: "ℕ", description: "Natural numbers" },
        { symbol: "\\mathbb{Z}", display: "ℤ", description: "Integers" },
        {
          symbol: "\\mathbb{Q}",
          display: "ℚ",
          description: "Rational numbers",
        },
        { symbol: "\\mathbb{C}", display: "ℂ", description: "Complex numbers" },
        { symbol: "\\mathbb{P}", display: "ℙ", description: "Prime numbers" },
      ],
    },
    logic: {
      title: "Logic",
      symbols: [
        { symbol: "\\land", display: "∧", description: "Logical and" },
        { symbol: "\\lor", display: "∨", description: "Logical or" },
        { symbol: "\\neg", display: "¬", description: "Logical not" },
        { symbol: "\\lnot", display: "¬", description: "Logical not" },
        { symbol: "\\forall", display: "∀", description: "For all" },
        { symbol: "\\exists", display: "∃", description: "There exists" },
        { symbol: "\\nexists", display: "∄", description: "Does not exist" },
        { symbol: "\\therefore", display: "∴", description: "Therefore" },
        { symbol: "\\because", display: "∵", description: "Because" },
        { symbol: "\\top", display: "⊤", description: "True" },
        { symbol: "\\bot", display: "⊥", description: "False" },
        { symbol: "\\vdash", display: "⊢", description: "Proves" },
        { symbol: "\\models", display: "⊨", description: "Models" },
      ],
    },
    arrows: {
      title: "Arrows",
      symbols: [
        { symbol: "\\rightarrow", display: "→", description: "Right arrow" },
        { symbol: "\\leftarrow", display: "←", description: "Left arrow" },
        {
          symbol: "\\leftrightarrow",
          display: "↔",
          description: "Left-right arrow",
        },
        { symbol: "\\Rightarrow", display: "⇒", description: "Implies" },
        { symbol: "\\Leftarrow", display: "⇐", description: "Implied by" },
        {
          symbol: "\\Leftrightarrow",
          display: "⇔",
          description: "If and only if",
        },
        { symbol: "\\uparrow", display: "↑", description: "Up arrow" },
        { symbol: "\\downarrow", display: "↓", description: "Down arrow" },
        { symbol: "\\updownarrow", display: "↕", description: "Up-down arrow" },
        { symbol: "\\Uparrow", display: "⇑", description: "Double up arrow" },
        {
          symbol: "\\Downarrow",
          display: "⇓",
          description: "Double down arrow",
        },
        { symbol: "\\nearrow", display: "↗", description: "Northeast arrow" },
        { symbol: "\\searrow", display: "↘", description: "Southeast arrow" },
        { symbol: "\\swarrow", display: "↙", description: "Southwest arrow" },
        { symbol: "\\nwarrow", display: "↖", description: "Northwest arrow" },
        { symbol: "\\mapsto", display: "↦", description: "Maps to" },
        { symbol: "\\longmapsto", display: "⟼", description: "Long maps to" },
        {
          symbol: "\\hookrightarrow",
          display: "↪",
          description: "Hook right arrow",
        },
        {
          symbol: "\\hookleftarrow",
          display: "↩",
          description: "Hook left arrow",
        },
      ],
    },
    geometry: {
      title: "Geometry",
      symbols: [
        { symbol: "\\angle", display: "∠", description: "Angle" },
        {
          symbol: "\\measuredangle",
          display: "∡",
          description: "Measured angle",
        },
        { symbol: "\\triangle", display: "△", description: "Triangle" },
        { symbol: "\\square", display: "□", description: "Square" },
        { symbol: "\\circ", display: "∘", description: "Circle" },
        { symbol: "\\bigcirc", display: "◯", description: "Big circle" },
        { symbol: "\\parallel", display: "∥", description: "Parallel" },
        { symbol: "\\perp", display: "⊥", description: "Perpendicular" },
        { symbol: "\\cong", display: "≅", description: "Congruent" },
        { symbol: "\\sim", display: "∼", description: "Similar" },
        { symbol: "\\degree", display: "°", description: "Degree" },
        { symbol: "^\\circ", display: "°", description: "Degree symbol" },
      ],
    },
    algebra: {
      title: "Algebra",
      symbols: [
        { symbol: "\\log", display: "log", description: "Logarithm" },
        { symbol: "\\ln", display: "ln", description: "Natural log" },
        { symbol: "\\lg", display: "lg", description: "Log base 10" },
        { symbol: "\\log_2", display: "log₂", description: "Log base 2" },
        { symbol: "\\exp", display: "exp", description: "Exponential" },
        { symbol: "e", display: "e", description: "Euler's number" },
        { symbol: "e^x", display: "eˣ", description: "e to the x" },
        { symbol: "\\det", display: "det", description: "Determinant" },
        { symbol: "\\dim", display: "dim", description: "Dimension" },
        { symbol: "\\ker", display: "ker", description: "Kernel" },
        { symbol: "\\deg", display: "deg", description: "Degree" },
        { symbol: "\\gcd", display: "gcd", description: "GCD" },
        { symbol: "\\max", display: "max", description: "Maximum" },
        { symbol: "\\min", display: "min", description: "Minimum" },
        { symbol: "\\sup", display: "sup", description: "Supremum" },
        { symbol: "\\inf", display: "inf", description: "Infimum" },
        { symbol: "\\arg", display: "arg", description: "Argument" },
      ],
    },
    numberTheory: {
      title: "Number Theory",
      symbols: [
        { symbol: "\\mod", display: "mod", description: "Modulo" },
        { symbol: "\\pmod{n}", display: "(mod n)", description: "Modulo n" },
        { symbol: "\\bmod", display: "mod", description: "Binary mod" },
        { symbol: "\\equiv", display: "≡", description: "Congruent" },
        { symbol: "\\not\\equiv", display: "≢", description: "Not congruent" },
        { symbol: "\\mid", display: "∣", description: "Divides" },
        { symbol: "\\nmid", display: "∤", description: "Does not divide" },
        { symbol: "!", display: "!", description: "Factorial" },
        { symbol: "\\binom{n}{k}", display: "C(n,k)", description: "Binomial" },
        { symbol: "\\mathbb{P}", display: "ℙ", description: "Primes" },
      ],
    },
    statistics: {
      title: "Statistics & Probability",
      symbols: [
        { symbol: "\\bar{x}", display: "x̄", description: "Mean" },
        { symbol: "\\hat{x}", display: "x̂", description: "Estimator" },
        { symbol: "\\tilde{x}", display: "x̃", description: "Median" },
        { symbol: "\\mu", display: "μ", description: "Mean (population)" },
        { symbol: "\\sigma", display: "σ", description: "Standard deviation" },
        { symbol: "\\sigma^2", display: "σ²", description: "Variance" },
        { symbol: "\\sum", display: "Σ", description: "Sum" },
        { symbol: "n!", display: "n!", description: "Factorial" },
        {
          symbol: "\\binom{n}{k}",
          display: "C(n,k)",
          description: "Combinations",
        },
        { symbol: "P(A)", display: "P(A)", description: "Probability" },
        {
          symbol: "P(A|B)",
          display: "P(A|B)",
          description: "Conditional probability",
        },
        { symbol: "E[X]", display: "E[X]", description: "Expected value" },
        { symbol: "Var(X)", display: "Var(X)", description: "Variance" },
        { symbol: "\\chi^2", display: "χ²", description: "Chi-squared" },
      ],
    },
    brackets: {
      title: "Brackets & Delimiters",
      symbols: [
        { symbol: "()", display: "( )", description: "Parentheses" },
        { symbol: "[]", display: "[ ]", description: "Brackets" },
        { symbol: "\\{\\}", display: "{ }", description: "Braces" },
        {
          symbol: "\\langle \\rangle",
          display: "⟨ ⟩",
          description: "Angle brackets",
        },
        { symbol: "|x|", display: "|x|", description: "Absolute value" },
        { symbol: "\\|x\\|", display: "‖x‖", description: "Norm" },
        { symbol: "\\lfloor x \\rfloor", display: "⌊x⌋", description: "Floor" },
        { symbol: "\\lceil x \\rceil", display: "⌈x⌉", description: "Ceiling" },
        {
          symbol: "\\left( \\right)",
          display: "( )",
          description: "Auto-sized parentheses",
        },
        {
          symbol: "\\left[ \\right]",
          display: "[ ]",
          description: "Auto-sized brackets",
        },
        {
          symbol: "\\left\\{ \\right\\}",
          display: "{ }",
          description: "Auto-sized braces",
        },
      ],
    },
    misc: {
      title: "Miscellaneous",
      symbols: [
        { symbol: "\\dots", display: "…", description: "Ellipsis" },
        { symbol: "\\cdots", display: "⋯", description: "Centered dots" },
        { symbol: "\\ldots", display: "…", description: "Lower dots" },
        { symbol: "\\vdots", display: "⋮", description: "Vertical dots" },
        { symbol: "\\ddots", display: "⋱", description: "Diagonal dots" },
        { symbol: "\\aleph", display: "ℵ", description: "Aleph" },
        { symbol: "\\hbar", display: "ℏ", description: "H-bar (Planck)" },
        { symbol: "\\ell", display: "ℓ", description: "Script l" },
        { symbol: "\\Re", display: "ℜ", description: "Real part" },
        { symbol: "\\Im", display: "ℑ", description: "Imaginary part" },
        { symbol: "\\wp", display: "℘", description: "Weierstrass p" },
        { symbol: "\\prime", display: "′", description: "Prime" },
        { symbol: "\\backslash", display: "\\", description: "Backslash" },
        { symbol: "\\dagger", display: "†", description: "Dagger" },
        { symbol: "\\ddagger", display: "‡", description: "Double dagger" },
        { symbol: "\\sharp", display: "♯", description: "Sharp" },
        { symbol: "\\flat", display: "♭", description: "Flat" },
        { symbol: "\\natural", display: "♮", description: "Natural" },
        { symbol: "\\clubsuit", display: "♣", description: "Club suit" },
        { symbol: "\\diamondsuit", display: "♢", description: "Diamond suit" },
        { symbol: "\\heartsuit", display: "♡", description: "Heart suit" },
        { symbol: "\\spadesuit", display: "♠", description: "Spade suit" },
      ],
    },
    advanced: {
      title: "Advanced Structures",
      symbols: [
        {
          symbol: "\\begin{matrix} a & b \\\\ c & d \\end{matrix}",
          display: "Matrix",
          description: "2x2 Matrix",
        },
        {
          symbol: "\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}",
          display: "( )",
          description: "Matrix with parentheses",
        },
        {
          symbol: "\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}",
          display: "[ ]",
          description: "Matrix with brackets",
        },
        {
          symbol: "\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix}",
          display: "| |",
          description: "Determinant",
        },
        {
          symbol: "\\begin{pmatrix} a \\\\ b \\end{pmatrix}",
          display: "Vector",
          description: "Column vector",
        },
        {
          symbol:
            "\\begin{cases} x, & \\text{if } x > 0 \\\\ 0, & \\text{otherwise} \\end{cases}",
          display: "Cases",
          description: "Piecewise function",
        },
        {
          symbol: "\\binom{n}{k}",
          display: "C(n,k)",
          description: "Binomial coefficient",
        },
        { symbol: "\\overline{AB}", display: "A̅B̅", description: "Overline" },
        {
          symbol: "\\underline{AB}",
          display: "A_B_",
          description: "Underline",
        },
        {
          symbol: "\\overrightarrow{AB}",
          display: "A⃗B⃗",
          description: "Vector arrow",
        },
        {
          symbol: "\\overleftarrow{AB}",
          display: "A⃐B⃐",
          description: "Left vector arrow",
        },
        { symbol: "\\vec{v}", display: "v⃗", description: "Vector notation" },
        { symbol: "\\hat{i}", display: "î", description: "Unit vector" },
        { symbol: "\\dot{x}", display: "ẋ", description: "Dot (derivative)" },
        { symbol: "\\ddot{x}", display: "ẍ", description: "Double dot" },
        { symbol: "\\mathbf{v}", display: "v", description: "Bold (vector)" },
        { symbol: "\\mathit{x}", display: "x", description: "Italic" },
        { symbol: "\\mathcal{L}", display: "𝓛", description: "Calligraphic" },
        { symbol: "\\mathfrak{g}", display: "𝔤", description: "Fraktur" },
        {
          symbol: "\\text{text}",
          display: "text",
          description: "Text in math mode",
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
    <div className={`math-toolbar ${className}`}>
      {Object.entries(mathSymbols).map(([categoryKey, category]) => (
        <div key={categoryKey} className="math-category">
          <div
            className="math-category-header"
            onClick={() => toggleCategory(categoryKey)}
          >
            <span>{category.title}</span>
            <span
              className={`math-category-toggle ${
                expandedCategories[categoryKey] ? "expanded" : ""
              }`}
            >
              ▼
            </span>
          </div>
          {expandedCategories[categoryKey] && (
            <div className="math-category-content">
              {category.symbols.map((item, index) => (
                <button
                  key={index}
                  className="math-button"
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

export default MathToolbar;
