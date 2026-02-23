# User Side - Chemistry Equation Renderer Setup Guide

This guide provides everything needed to render chemistry equations on the user side.

## Step 1: Add CDN Links to HTML

Add these lines in the `<head>` section of your user-side HTML file (usually `index.html`):

```html
<!-- KaTeX CSS for equation rendering -->
<link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css"
  integrity="sha512-YB8z6fBEPiNQp3d4g8xRmHEHCWE1q4uFBzxLZ8lR2kS8+R7o7Q8aXjP0AScCSKZrj4HKT/1g7F0sH5cqGbBOew=="
  crossorigin="anonymous"
/>

<!-- KaTeX mhchem extension for chemistry equations -->
<script
  defer
  src="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/contrib/mhchem.min.js"
  integrity="sha512-dJ3GNdwczLkqQkwxKZo8c8UKEJy5F5f9pW5sMG5HKPL0B7WzDj/FZqLJuGkW2GnZPMPKRfwIpx3Qjpn6z7HWGA=="
  crossorigin="anonymous"
></script>
```

## Step 2: Install NPM Packages

Run this command in your user-side project terminal:

```bash
npm install react-katex katex
```

## Step 3: Create EquationRenderer Component

Create a new file `EquationRenderer.js` in your components folder and paste this code:

```javascript
import React from "react";
import { InlineMath, BlockMath } from "react-katex";
import "katex/dist/katex.min.css";

// Import mhchem extension for chemistry
import "katex/dist/contrib/mhchem.min.js";

/**
 * EquationRenderer Component
 * Renders mathematical and chemical equations using KaTeX with mhchem support
 *
 * @param {string} latex - The LaTeX string to render (supports \ce{} for chemistry)
 * @param {boolean} displayMode - If true, renders as block equation; if false, renders inline
 * @param {string} className - Additional CSS classes
 */
const EquationRenderer = ({ latex, displayMode = false, className = "" }) => {
  if (!latex) return null;

  try {
    const options = {
      strict: false, // Allow flexible LaTeX syntax
      trust: true, // CRITICAL: Required for chemistry equations (mhchem)
      throwOnError: false, // Don't crash on errors, show them instead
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
```

## Step 4: Usage Examples

### Example 1: Basic Chemistry Equation

```javascript
import EquationRenderer from "./components/EquationRenderer";

function Question() {
  return (
    <div>
      <p>
        Water formula: <EquationRenderer latex="\ce{H2O}" />
      </p>
    </div>
  );
}
```

### Example 2: Chemical Reaction (Display Mode)

```javascript
<EquationRenderer latex="\ce{2H2 + O2 -> 2H2O}" displayMode={true} />
```

### Example 3: Complex Chemistry with Math

```javascript
<EquationRenderer
  latex="\ce{H2SO4} + 2\ce{NaOH} -> \ce{Na2SO4} + 2\ce{H2O}"
  displayMode={true}
/>
```

### Example 4: In Question Display Component

```javascript
import EquationRenderer from "./components/EquationRenderer";

function QuestionDisplay({ question }) {
  // Parse question text and render equations
  const renderQuestionText = (text) => {
    // Split by equation markers if needed
    // For now, if the entire question is LaTeX:
    if (text.includes("\\ce{") || text.includes("\\frac{")) {
      return <EquationRenderer latex={text} />;
    }
    return <span>{text}</span>;
  };

  return (
    <div className="question">
      <div className="question-text">
        {renderQuestionText(question.questionEng)}
      </div>

      <div className="options">
        {question.options.map((option, index) => (
          <div key={index} className="option">
            {option.text.includes("\\ce{") ? (
              <EquationRenderer latex={option.text} />
            ) : (
              <span>{option.text}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
```

### Example 5: Mixed Text and Equations

```javascript
import React from "react";
import EquationRenderer from "./components/EquationRenderer";

function MixedContentRenderer({ content }) {
  // If content has both text and equations, you may need to parse it
  // Simple approach: render the whole thing if it contains LaTeX

  const hasEquation =
    content.includes("\\ce{") ||
    content.includes("\\frac{") ||
    content.includes("\\");

  if (hasEquation) {
    return <EquationRenderer latex={content} />;
  }

  return <div>{content}</div>;
}

export default MixedContentRenderer;
```

## Common Chemistry Equation Formats

### Basic Formulas

- Water: `\ce{H2O}`
- Sulfuric acid: `\ce{H2SO4}`
- Calcium carbonate: `\ce{CaCO3}`

### Ions

- Hydrogen ion: `\ce{H+}`
- Hydroxide: `\ce{OH-}`
- Sulfate: `\ce{SO4^2-}`

### Reactions

- Simple reaction: `\ce{2H2 + O2 -> 2H2O}`
- Equilibrium: `\ce{N2 + 3H2 <=> 2NH3}`
- With conditions: `\ce{CH4 + 2O2 ->[\Delta] CO2 + 2H2O}`

### States

- Solid: `\ce{NaCl(s)}`
- Liquid: `\ce{H2O(l)}`
- Gas: `\ce{O2(g)}`
- Aqueous: `\ce{NaCl(aq)}`

## Troubleshooting

### Issue: Equations not rendering

**Solution**: Ensure mhchem script is loaded before React app initializes. Use `defer` attribute in script tag.

### Issue: "trust" error

**Solution**: Make sure `trust: true` is set in options.

### Issue: Chemistry equations show raw LaTeX

**Solution**:

1. Verify mhchem.min.js is loaded (check browser console)
2. Check that `\ce{}` syntax is used for chemistry
3. Ensure KaTeX version is 0.16.9 or higher

### Issue: Inline vs Block rendering

**Solution**:

- Use `displayMode={false}` for inline equations (within text)
- Use `displayMode={true}` for centered block equations

## Full Component Example for Test Display

```javascript
import React from "react";
import EquationRenderer from "./components/EquationRenderer";
import "./TestDisplay.css";

function TestDisplay({ questions }) {
  return (
    <div className="test-container">
      {questions.map((question, qIndex) => (
        <div key={question._id} className="question-card">
          <div className="question-number">Question {qIndex + 1}</div>

          {/* Question Text */}
          <div className="question-text">
            <EquationRenderer
              latex={question.questionEng}
              displayMode={false}
            />
          </div>

          {/* Question Image (if any) */}
          {question.questionImage && (
            <img
              src={question.questionImage}
              alt="Question"
              className="question-image"
            />
          )}

          {/* Options */}
          <div className="options-container">
            {["optionA", "optionB", "optionC", "optionD"].map((opt, idx) => (
              <div key={opt} className="option-item">
                <input
                  type="radio"
                  name={`question-${question._id}`}
                  id={`${question._id}-${opt}`}
                />
                <label htmlFor={`${question._id}-${opt}`}>
                  <span className="option-label">
                    {String.fromCharCode(65 + idx)}.
                  </span>
                  <span className="option-content">
                    {question[opt]?.text ? (
                      <EquationRenderer
                        latex={question[opt].text}
                        displayMode={false}
                      />
                    ) : (
                      question[opt]
                    )}
                  </span>
                </label>
              </div>
            ))}
          </div>

          {/* Explanation (if showing answers) */}
          {question.explanation && (
            <div className="explanation">
              <strong>Explanation:</strong>
              <EquationRenderer
                latex={question.explanation}
                displayMode={false}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default TestDisplay;
```

## CSS for Better Display

```css
.question-card {
  background: white;
  padding: 20px;
  margin-bottom: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.question-text {
  font-size: 16px;
  line-height: 1.6;
  margin-bottom: 15px;
  color: #333;
}

.options-container {
  margin-top: 15px;
}

.option-item {
  display: flex;
  align-items: center;
  padding: 10px;
  margin-bottom: 8px;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.option-item:hover {
  background-color: #f5f5f5;
}

.option-content {
  display: inline-block;
  margin-left: 8px;
}

/* Ensure equations don't break layout */
.katex {
  font-size: 1em;
}

.katex-display {
  margin: 10px 0;
  overflow-x: auto;
  overflow-y: hidden;
}
```

## Summary

✅ **Key Requirements**:

1. KaTeX CSS and mhchem JS in HTML head
2. Install `react-katex` and `katex` packages
3. Use EquationRenderer component with `trust: true`
4. Use `\ce{}` syntax for all chemistry equations
5. Set `displayMode` appropriately (inline vs block)

✅ **Chemistry Syntax**: All chemistry must use `\ce{}` wrapper (e.g., `\ce{H2O}`)

✅ **Critical Option**: `trust: true` is required for chemistry equations to work
