# 🎯 New Equation System Guide

## Overview

Complete fresh implementation using **KaTeX** for fast, reliable rendering of both **Math** and **Chemistry** equations.

## ✨ Key Features

### 1. **Dual Toolbar System**

- **Math Toolbar** - For mathematical equations, symbols, Greek letters
- **Chemistry Toolbar** - For chemical formulas, reactions, compounds

### 2. **Click-to-Insert Workflow**

1. Click in any text field (question, option, explanation)
2. Click a symbol from the toolbar
3. Symbol is automatically inserted with proper delimiters `\(...\)`
4. Continue typing or add more symbols

### 3. **Live Preview Mode**

- Toggle between **Edit** and **Preview** modes
- Preview renders all equations in real-time using KaTeX
- No manual refresh needed

### 4. **Auto-Detection**

- Automatically switches to Chemistry toolbar for chemistry sections
- Detects section names containing "chemistry" or "रसायन"

## 🔢 Math Symbols

### Basic Operations

- **Fraction**: `\frac{a}{b}` → a/b
- **Square Root**: `\sqrt{x}` → √x
- **Power**: `x^{n}` → xⁿ
- **Subscript**: `x_{n}` → xₙ
- **Sum**: `\sum_{i=1}^{n}` → ∑
- **Integral**: `\int_{a}^{b}` → ∫
- **Limit**: `\lim_{x \to \infty}` → lim

### Greek Letters

α β γ δ ε θ λ π σ ω

### Operators

± × ÷ ≠ ≤ ≥ ≈ ∞

## 🧪 Chemistry Symbols

### Common Elements

H, O, C, N, Na, Cl, Ca, Fe

### Common Compounds

- Water: `\ce{H2O}` → H₂O
- CO₂: `\ce{CO2}` → CO₂
- Ammonia: `\ce{NH3}` → NH₃
- HCl: `\ce{HCl}` → HCl

### Reaction Arrows

- Forward: `\ce{->}` → →
- Reversible: `\ce{<=>}` → ⇌
- Equilibrium: `\ce{<->}` → ↔

### States

- Gas: `\ce{(g)}`
- Liquid: `\ce{(l)}`
- Solid: `\ce{(s)}`
- Aqueous: `\ce{(aq)}`

### Charges

- Plus: `\ce{^+}` → ⁺
- Minus: `\ce{^-}` → ⁻
- 2+: `\ce{^2+}` → ²⁺

## 📝 Usage Examples

### Math Example

```
Question: Find the integral \(\int_{0}^{\pi} x \sin(x) \, dx\)

Option A: \(\pi\)
Option B: \(2\pi\)
```

### Chemistry Example

```
Question: What is the pH when \(\ce{HCl}\) at \(10^{-3}\) M is dissolved?

Explanation: \(\ce{HCl -> H+ + Cl-}\) and pH = \(-\log(10^{-3}) = 3\)
```

## 🎨 How It Works

### Technology Stack

- **KaTeX 0.16+** - Fast math rendering (5x faster than MathJax)
- **react-katex** - React wrapper for KaTeX
- **mhchem** - Chemistry extension for KaTeX

### Rendering Process

1. User types or inserts symbols → Text contains `\(...\)` delimiters
2. In Preview mode → Parser splits text by `\(...\)` and `$$...$$`
3. Text parts → Rendered as plain text
4. Equation parts → Rendered by KaTeX with mhchem support
5. Result → Beautiful equations displayed inline or as blocks

### Advantages over MathJax

✅ **5x faster** rendering speed
✅ **No async loading** issues
✅ **Consistent output** - server-side rendering possible
✅ **Smaller bundle** size (120KB vs 650KB)
✅ **Built-in mhchem** support with proper loading

## 🚀 Quick Start

1. **Navigate to Add Question page**
2. **Choose toolbar**: Click Math 🔢 or Chemistry 🧪 tab
3. **Click in a text field** (question, option, or explanation)
4. **Click symbols** from toolbar - they insert automatically
5. **Toggle Preview** 👁 to see rendered equations
6. **Fill demo** to see complete examples

## 🎯 Demo Data

### Math Demo

- Integration problem with step-by-step solution
- Uses fractions, integrals, Greek letters
- Shows both inline and display equations

### Chemistry Demo

- pH calculation problem
- Chemical formulas with subscripts
- Reaction equations with arrows
- Proper acid dissociation notation

## 🐛 Troubleshooting

### Chemistry not rendering?

- **Solution**: Hard refresh browser (Ctrl+Shift+R)
- The mhchem extension loads from CDN

### Symbols not inserting?

- **Solution**: Click in the text field first
- Cursor must be in a textarea

### Equations showing as text?

- **Solution**: Check delimiters - must be `\(...\)` for inline
- Use Preview mode to verify rendering

## 📚 Further Documentation

### KaTeX Documentation

- https://katex.org/docs/supported.html
- Complete list of supported functions

### mhchem Documentation

- https://mhchem.github.io/MathJax-mhchem/
- Chemistry notation reference

## 💡 Tips

1. **Use Preview frequently** - Catch rendering errors early
2. **Chemistry sections** - Wrap formulas in `\ce{...}`
3. **Complex math** - Use display mode `$$...$$` for multi-line
4. **Mix content** - You can use both math and chemistry in same question
5. **Copy-paste** - Works! You can copy equations from demo

---

**Built with ❤️ for Jupiter Institute Admin Panel**
