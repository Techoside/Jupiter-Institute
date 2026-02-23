# Chemistry Equation Editor Guide

This guide explains how to use the chemistry equation editor feature in the Jupiter Institute Admin Panel.

## Features

The chemistry toolbar provides:

- **Chemical Formulas**: Easy insertion of common chemical compounds
- **Reaction Arrows**: Various types of reaction arrows and equilibrium symbols
- **Bonds & Structures**: Single, double, triple bonds and molecular structures
- **Organic Chemistry**: Functional groups and organic compounds
- **Thermodynamics**: Energy-related symbols (ΔH, ΔG, ΔS, etc.)
- **Equilibrium & Kinetics**: Equilibrium constants, rate constants, pH, pOH
- **Acids, Bases & Salts**: Common compounds in acid-base chemistry

## Auto-Detection

The chemistry toolbar will automatically be selected when:

- The section name contains "chemistry" (case-insensitive)
- The section name contains "रसायन" (Hindi for chemistry)

You can manually switch between Math and Chemistry toolbars using the tabs above the toolbar.

## Using the mhchem Package

Chemical formulas use the `\ce{}` command from the mhchem LaTeX package. This provides automatic formatting for chemical equations.

### Basic Chemical Formulas

| Input        | Rendered | Description       |
| ------------ | -------- | ----------------- |
| `\ce{H2O}`   | H₂O      | Water             |
| `\ce{CO2}`   | CO₂      | Carbon dioxide    |
| `\ce{H2SO4}` | H₂SO₄    | Sulfuric acid     |
| `\ce{NH3}`   | NH₃      | Ammonia           |
| `\ce{CaCO3}` | CaCO₃    | Calcium carbonate |

### Ions

| Input         | Rendered | Description   |
| ------------- | -------- | ------------- |
| `\ce{H+}`     | H⁺       | Hydrogen ion  |
| `\ce{OH-}`    | OH⁻      | Hydroxide ion |
| `\ce{SO4^2-}` | SO₄²⁻    | Sulfate ion   |
| `\ce{NH4+}`   | NH₄⁺     | Ammonium ion  |

### Chemical Reactions

```latex
\ce{2H2 + O2 -> 2H2O}
```

Renders as: 2H₂ + O₂ → 2H₂O

```latex
\ce{N2 + 3H2 <=> 2NH3}
```

Renders as: N₂ + 3H₂ ⇌ 2NH₃

### Reactions with Conditions

Use `\xrightarrow{}` or `\xleftarrow{}` for arrows with conditions:

```latex
\ce{A + B} \xrightarrow{\text{heat}} \ce{C + D}
```

Renders as: A + B →(heat) C + D

```latex
\ce{CH3COOH + NaOH} \xrightarrow[\text{catalyst}]{\text{heat}} \ce{CH3COONa + H2O}
```

### States of Matter

Add states using parentheses:

```latex
\ce{NaCl(s) + H2O(l) -> Na+(aq) + Cl-(aq)}
```

### Bonds

| Input      | Rendered | Description |
| ---------- | -------- | ----------- |
| `\ce{C-C}` | C−C      | Single bond |
| `\ce{C=C}` | C=C      | Double bond |
| `\ce{C#C}` | C≡C      | Triple bond |

### Organic Chemistry Examples

```latex
\ce{CH3-CH2-OH}
```

Ethanol structure

```latex
\ce{R-COOH}
```

Generic carboxylic acid

```latex
\ce{C6H6}
```

Benzene molecular formula

## Thermodynamics & Equilibrium

### Energy Changes

```latex
\Delta H = -890 \text{ kJ/mol}
```

```latex
\Delta G^\circ = \Delta H^\circ - T\Delta S^\circ
```

### Equilibrium Constants

```latex
K_c = \frac{[\ce{C}][\ce{D}]}{[\ce{A}][\ce{B}]}
```

```latex
\text{pH} = -\log[\ce{H+}]
```

## Complete Example

Here's a complete question example for chemistry:

### Question

"Calculate the pH of a solution formed when 0.1 M HCl reacts completely with NaOH."

```latex
\ce{HCl(aq) + NaOH(aq) -> NaCl(aq) + H2O(l)}

Given: $[\ce{H+}] = 1 \times 10^{-7}$ M (after neutralization)

\text{pH} = -\log[\ce{H+}] = -\log(10^{-7}) = 7
```

### Explanation

```latex
The neutralization reaction is:
\ce{HCl + NaOH -> NaCl + H2O}

Since both acid and base are of equal strength and concentration,
complete neutralization occurs, resulting in a neutral solution with pH = 7.
```

## Tips for Using the Chemistry Toolbar

1. **Click on a text field first**: Always click in the question, option, or explanation field before clicking toolbar buttons
2. **Wrap with delimiters**: Use `\\( \\)` for inline chemistry or `$$ $$` for display mode
3. **Combine with math**: You can use both chemistry and math notation in the same expression
4. **Preview before submitting**: Always use the preview mode to verify your equations render correctly

## Common Patterns

### Acid-Base Reactions

```latex
\ce{HA <=> H+ + A-}

K_a = \frac{[\ce{H+}][\ce{A-}]}{[\ce{HA}]}
```

### Redox Reactions

```latex
\ce{Zn(s) + Cu^2+(aq) -> Zn^2+(aq) + Cu(s)}

E^\circ_{\text{cell}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}}
```

### Gas Laws

```latex
PV = nRT

\ce{N2(g) + 3H2(g) <=> 2NH3(g)}

K_p = \frac{P_{\ce{NH3}}^2}{P_{\ce{N2}} \cdot P_{\ce{H2}}^3}
```

## Troubleshooting

### Formula not rendering?

- Make sure you're using `\ce{}` for chemical formulas
- Check that MathJax is loaded (green checkmark should appear)
- Verify proper delimiter usage: `\\(` and `\\)` for inline, or `$$` for display

### Subscripts/Superscripts not working?

- Inside `\ce{}`, use normal notation: `\ce{H2O}` not `\ce{H_2O}`
- For charges, use `^` inside: `\ce{SO4^2-}`

### Special characters?

- Use proper LaTeX escaping for special characters
- Greek letters work inside math mode: `\alpha`, `\beta`, etc.
- For degree symbol: `^\circ` or use Unicode °

## Reference Resources

- [mhchem Package Documentation](https://mhchem.github.io/MathJax-mhchem/)
- MathJax Chemistry Extension
- LaTeX Chemical Equation Guide

---

Happy chemistry question creation! 🧪⚗️
