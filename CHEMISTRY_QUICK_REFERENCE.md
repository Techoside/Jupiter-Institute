# Quick Reference: Chemistry Symbols

## Most Commonly Used Chemistry Notation

### Basic Chemical Formulas

```latex
\ce{H2O}          → H₂O (Water)
\ce{CO2}          → CO₂ (Carbon dioxide)
\ce{H2SO4}        → H₂SO₄ (Sulfuric acid)
\ce{NH3}          → NH₃ (Ammonia)
\ce{CH4}          → CH₄ (Methane)
\ce{NaCl}         → NaCl (Sodium chloride)
```

### Ions

```latex
\ce{H+}           → H⁺ (Hydrogen ion)
\ce{OH-}          → OH⁻ (Hydroxide ion)
\ce{Na+}          → Na⁺ (Sodium ion)
\ce{SO4^2-}       → SO₄²⁻ (Sulfate ion)
\ce{NH4+}         → NH₄⁺ (Ammonium ion)
\ce{CO3^2-}       → CO₃²⁻ (Carbonate ion)
```

### Chemical Reactions

```latex
\ce{A + B -> C}                    → A + B → C
\ce{2H2 + O2 -> 2H2O}             → 2H₂ + O₂ → 2H₂O
\ce{A <=> B}                       → A ⇌ B (Equilibrium)
\ce{N2 + 3H2 <=> 2NH3}            → N₂ + 3H₂ ⇌ 2NH₃
```

### Reactions with Conditions

```latex
\ce{A} \xrightarrow{\text{heat}} \ce{B}
\ce{A} \xrightarrow[\text{catalyst}]{\text{heat}} \ce{B}
\ce{CaCO3} \xrightarrow{\Delta} \ce{CaO + CO2}
```

### States of Matter

```latex
\ce{NaCl(s)}      → NaCl₍ₛ₎ (Solid)
\ce{H2O(l)}       → H₂O₍ₗ₎ (Liquid)
\ce{O2(g)}        → O₂₍g₎ (Gas)
\ce{Na+(aq)}      → Na⁺₍ₐq₎ (Aqueous)
```

### Organic Chemistry

```latex
\ce{CH3-}         → CH₃- (Methyl group)
\ce{-OH}          → -OH (Hydroxyl)
\ce{-COOH}        → -COOH (Carboxyl)
\ce{-NH2}         → -NH₂ (Amino)
\ce{C6H6}         → C₆H₆ (Benzene)
```

### Thermodynamics

```latex
\Delta H          → ΔH (Enthalpy change)
\Delta G          → ΔG (Gibbs free energy)
\Delta S          → ΔS (Entropy change)
\Delta H^\circ    → ΔH° (Standard enthalpy)
```

### Equilibrium & pH

```latex
K_c               → Kc (Equilibrium constant)
K_a               → Ka (Acid dissociation constant)
K_b               → Kb (Base dissociation constant)
K_{sp}            → Ksp (Solubility product)
\text{pH}         → pH
[\ce{H+}]         → [H⁺] (Concentration)
```

## Complete Example Questions

### Example 1: Acid-Base Reaction

**Question:**

```latex
What is the pH of a 0.01 M solution of \ce{HCl}?
```

**Explanation:**

```latex
\ce{HCl} is a strong acid and dissociates completely:
\ce{HCl -> H+ + Cl-}

[\ce{H+}] = 0.01 M = 1 \times 10^{-2} M

\text{pH} = -\log[\ce{H+}] = -\log(10^{-2}) = 2
```

### Example 2: Chemical Equilibrium

**Question:**

```latex
For the reaction \ce{N2(g) + 3H2(g) <=> 2NH3(g)}, write the expression for K_p.
```

**Answer:**

```latex
K_p = \frac{P_{\ce{NH3}}^2}{P_{\ce{N2}} \cdot P_{\ce{H2}}^3}
```

### Example 3: Redox Reaction

**Question:**

```latex
Balance the redox reaction:
\ce{MnO4- + Fe^2+ -> Mn^2+ + Fe^3+} (in acidic medium)
```

**Answer:**

```latex
\ce{MnO4- + 8H+ + 5Fe^2+ -> Mn^2+ + 5Fe^3+ + 4H2O}
```

### Example 4: Organic Chemistry

**Question:**

```latex
What functional groups are present in \ce{CH3-CH2-COOH}?
```

**Answer:**

```latex
The compound contains:
- Methyl group (\ce{CH3-})
- Carboxyl group (\ce{-COOH})

This is propanoic acid.
```

### Example 5: Thermodynamics

**Question:**

```latex
Calculate \Delta G for a reaction where \Delta H = -50 kJ/mol,
\Delta S = -100 J/(mol·K), and T = 298 K.
```

**Solution:**

```latex
\Delta G = \Delta H - T\Delta S
\Delta G = -50 - (298 \times (-0.1))
\Delta G = -50 + 29.8 = -20.2 \text{ kJ/mol}
```

## Tips for Writing Chemistry Questions

1. **Always use `\ce{}`** for chemical formulas
2. **Use `\text{}`** for text labels like pH, pOH
3. **Combine math and chemistry**: Mix `\ce{}` with regular math notation
4. **Add states** for clarity: (s), (l), (g), (aq)
5. **Use proper arrows**: `->` for reactions, `<=>` for equilibrium
6. **Include conditions**: Use `\xrightarrow{}` for reaction conditions

## Common Mistakes to Avoid

❌ **Wrong:** `H_2O` (using math subscript)
✅ **Right:** `\ce{H2O}` (using chemistry notation)

❌ **Wrong:** `SO_4^{2-}` (manual formatting)
✅ **Right:** `\ce{SO4^2-}` (automatic formatting)

❌ **Wrong:** `->` in regular text
✅ **Right:** `\ce{->}` or use within `\ce{}` command

❌ **Wrong:** Mixing notation styles
✅ **Right:** Be consistent with `\ce{}` for all chemistry

## Keyboard Shortcuts (While Using Toolbar)

1. Click on text field first
2. Click chemistry symbol button
3. Symbol gets inserted at cursor position
4. Continue typing or click more symbols

---

**Print this guide or keep it handy while creating chemistry questions!** 🧪
