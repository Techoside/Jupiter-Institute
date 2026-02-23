# MathJax Integration Guide

This application has been integrated with MathJax 3 for rendering mathematical expressions in test questions, options, and explanations.

## Features

- **Automatic Math Rendering**: Mathematical expressions are automatically rendered when content is updated
- **Multiple Notation Support**: Supports both TeX/LaTeX and AMS math notation
- **Inline and Display Math**: Support for both inline `\\(x^2\\)` and display `\\[x^2\\]` mathematics
- **Real-time Preview**: Preview mode shows rendered math expressions
- **Error Handling**: Graceful error handling for invalid mathematical expressions

## Mathematical Notation Support

### Basic Syntax

| Description | Inline Format | Display Format | Rendered |
|------------|---------------|----------------|----------|
| Superscript | `x^2` | `x^2` | x² |
| Subscript | `x_1` | `x_1` | x₁ |
| Fraction | `\\frac{1}{2}` | `\\frac{1}{2}` | ½ |
| Square Root | `\\sqrt{x}` | `\\sqrt{x}` | √x |
| Greek Letters | `\\alpha, \\beta` | `\\alpha, \\beta` | α, β |

### Advanced Math

#### Calculus
- Integrals: `\\int_0^1 x^2 dx`
- Derivatives: `\\frac{d}{dx}f(x)`
- Limits: `\\lim_{x \\to 0} \\frac{\\sin x}{x}`
- Partial derivatives: `\\frac{\\partial f}{\\partial x}`

#### Algebra
- Matrices: `\\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}`
- Systems: `\\begin{cases} x + y = 1 \\\\ x - y = 0 \\end{cases}`
- Summation: `\\sum_{i=1}^{n} i^2`
- Products: `\\prod_{i=1}^{n} x_i`

#### Trigonometry
- Functions: `\\sin, \\cos, \\tan`
- Inverse: `\\sin^{-1}, \\arcsin`
- Hyperbolic: `\\sinh, \\cosh`

#### Geometry
- Angles: `\\angle ABC, \\measuredangle`
- Parallel: `AB \\parallel CD`
- Perpendicular: `AB \\perp CD`
- Congruent: `\\triangle ABC \\cong \\triangle DEF`

## Usage in Components

### Using the MathJax Hook

```javascript
import { useMathJax } from '../hooks/useMathJax';

function MyComponent() {
  const { mathJaxLoaded, typesetMath, mathJaxError } = useMathJax();
  
  // Check if MathJax is ready
  if (!mathJaxLoaded) {
    return <div>Loading math renderer...</div>;
  }
  
  // Handle errors
  if (mathJaxError) {
    return <div>Error loading math: {mathJaxError}</div>;
  }
  
  return <div>Math is ready!</div>;
}
```

### Using MathJax Component

```javascript
import MathJax from '../components/MathJax';

function QuestionDisplay() {
  return (
    <div>
      <p>Inline math: <MathJax>x^2 + y^2 = r^2</MathJax></p>
      <MathJax display>\\int_0^1 x^2 dx = \\frac{1}{3}</MathJax>
    </div>
  );
}
```

### Using MathJaxContainer

```javascript
import { MathJaxContainer } from '../components/MathJax';

function QuestionPreview({ content }) {
  return (
    <MathJaxContainer>
      <div dangerouslySetInnerHTML={{ __html: content }} />
    </MathJaxContainer>
  );
}
```

## Examples for Test Questions

### Physics Questions
```
Find the velocity of an object with kinetic energy \\(KE = \\frac{1}{2}mv^2\\) where \\(m = 10kg\\) and \\(KE = 100J\\).

Options:
A. \\(v = \\sqrt{\\frac{2 \\cdot 100}{10}} = \\sqrt{20} ≈ 4.47 m/s\\)
B. \\(v = 10 m/s\\)
C. \\(v = 5 m/s\\)
D. \\(v = 2 m/s\\)
```

### Mathematics Questions
```
Solve the quadratic equation \\(ax^2 + bx + c = 0\\) using the quadratic formula.

The solution is: \\[x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}\\]

For \\(x^2 - 5x + 6 = 0\\):
\\[x = \\frac{5 \\pm \\sqrt{25 - 24}}{2} = \\frac{5 \\pm 1}{2}\\]

So \\(x = 3\\) or \\(x = 2\\)
```

### Chemistry Questions
```
Calculate the molarity of a solution containing \\(2.5 mol\\) of \\(NaCl\\) in \\(500 mL\\) of water.

Formula: \\[M = \\frac{n}{V}\\]

Where:
- \\(M\\) = Molarity (mol/L)
- \\(n\\) = Number of moles
- \\(V\\) = Volume in liters

Solution: \\[M = \\frac{2.5 mol}{0.5 L} = 5 M\\]
```

## Best Practices

1. **Use appropriate delimiters**:
   - Inline math: `\\(expression\\)` or `$expression$`
   - Display math: `\\[expression\\]` or `$$expression$$`

2. **Escape special characters**:
   - Use `\\` for LaTeX commands
   - Use `\\\\` for line breaks in align environments

3. **Test expressions**:
   - Always preview your mathematical expressions
   - Check both inline and display modes

4. **Performance**:
   - Avoid unnecessary re-rendering by using stable content
   - Use MathJaxContainer for content with multiple expressions

## Common Math Expressions

### Fractions and Roots
- Simple fraction: `\\frac{1}{2}`
- Complex fraction: `\\frac{x^2 + 1}{x^2 - 1}`
- Square root: `\\sqrt{x}`
- nth root: `\\sqrt[n]{x}`

### Operators and Symbols
- Plus/minus: `\\pm`
- Times: `\\times`
- Division: `\\div`
- Approximately: `\\approx`
- Not equal: `\\neq`
- Less than or equal: `\\leq`
- Greater than or equal: `\\geq`

### Sets and Logic
- Element of: `\\in`
- Not element of: `\\notin`
- Subset: `\\subset`
- Union: `\\cup`
- Intersection: `\\cap`
- Implies: `\\Rightarrow`
- If and only if: `\\Leftrightarrow`

### Arrows
- Right arrow: `\\rightarrow` or `\\to`
- Left arrow: `\\leftarrow`
- Double arrow: `\\Rightarrow`
- Bidirectional: `\\leftrightarrow`

## Troubleshooting

### Common Issues

1. **Math not rendering**:
   - Check if MathJax is loaded: Look for "MathJax Ready" status
   - Verify proper delimiters: Use `\\(` and `\\)` for inline math
   - Check for syntax errors in mathematical expressions

2. **Slow rendering**:
   - Avoid complex expressions in frequently updated components
   - Use MathJaxContainer for static content

3. **Display issues**:
   - Ensure proper CSS is loaded
   - Check browser console for errors
   - Verify MathJax configuration

### Error Messages

- "MathJax not ready for typesetting": Wait for MathJax to load
- "Failed to load MathJax": Check internet connection and CDN availability
- "MathJax typesetting error": Check mathematical expression syntax

## Configuration

The MathJax configuration is set in `/public/index.html` and includes:
- TeX input with AMS extensions
- SVG output for better scaling
- Support for escaped characters
- Automatic typesetting disabled for manual control

For more details, see the [MathJax Documentation](https://docs.mathjax.org/en/latest/).