# Rendering Test Guide

## Current Configuration Status ✅

1. **MathJax Config** (`public/index.html`):

   - `inlineMath: [["\\(", "\\)"]]` ✅ Correct (single backslash)
   - mhchem package loaded ✅

2. **MathToolbar** (`src/components/MathToolbar.js`):

   - Symbols use `\frac{a}{b}` ✅ Correct (single backslash in code = proper string)

3. **ChemistryToolbar** (`src/components/ChemistryToolbar.js`):

   - Symbols use `\ce{H2O}` ✅ Correct (single backslash in code)

4. **Wrap Function** (`AddQuestion.js`):
   - Uses `\\(${text}\\)` ✅ Correct (double backslash in template literal = single in string)

## Test Steps - Math

1. **Open app** → Navigate to Add Question page
2. **Click in Question field**
3. **Click "a/b" button** from Math toolbar
   - Should insert: `\frac{a}{b}` (with single backslash)
4. **Select the inserted text** `\frac{a}{b}`
5. **Click "Inline Math" button** (above toolbar)
   - Should wrap as: `\(\frac{a}{b}\)`
6. **Click Preview mode**
   - Should render as: **a/b** fraction symbol ✓

## Test Steps - Chemistry

1. **Click Chemistry tab**
2. **Click in Question field**
3. **Click "H₂O" button**
   - Should insert: `\ce{H2O}` (with single backslash)
4. **Select the inserted text** `\ce{H2O}`
5. **Click "Inline Math" button**
   - Should wrap as: `\(\ce{H2O}\)`
6. **Click Preview mode**
   - Should render as: **H₂O** with subscript ✓

## Test Demo Data

### Math Demo:

1. Click "🧮 Fill Math Demo"
2. Click Preview
3. Should see: Integration symbols, π, fractions all rendered ✓

### Chemistry Demo:

1. Click "🧪 Fill Chemistry Demo"
2. Click Preview
3. Should see: HCl, H⁺, chemical equations all rendered ✓

## Troubleshooting

### If symbols show with double backslashes `\\frac`

- Check: Toolbar files should have `\frac` not `\\frac` in symbol property
- The code has `'\\frac{a}{b}'` which becomes `\frac{a}{b}` in the actual string

### If preview shows literal `\(` and `\)`

- Check: MathJax config in index.html should have `["\\(", "\\)"]` not `["\\\\(", "\\\\)"]`

### If nothing renders

1. Check browser console for MathJax errors
2. Verify "MathJax is ready" message appears
3. Check if mhchem package loaded (for chemistry)
4. Clear browser cache and hard reload (Ctrl+Shift+R)

## Expected Console Output

```
MathJax is ready
MathJaxContainer: Typesetting triggered
Calling typesetPromise...
MathJax typesetting successful!
```

## The Escaping Logic

### In JavaScript Code:

- `'\\frac'` → becomes `\frac` in the string
- `'\\\\frac'` → becomes `\\frac` in the string (WRONG - shows literally)

### In Template Literals:

- `` `\\(${text}\\)` `` → becomes `\(text\)` in the string
- `` `\\\\(${text}\\\\)` `` → becomes `\\(text\\)` in the string (WRONG)

### What MathJax Needs:

- The actual string content should be `\(` and `\)` for inline delimiters
- The actual symbols should be `\frac`, `\ce{H2O}`, etc.

---

**If still not working after these fixes, press Ctrl+Shift+R to hard reload the page!**
