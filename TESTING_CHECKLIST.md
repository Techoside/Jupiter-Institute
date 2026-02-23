# Testing Checklist - Chemistry Toolbar Feature

## Pre-Testing Setup

- [ ] Ensure the app is running: `npm start`
- [ ] Clear browser cache
- [ ] Check console for any errors
- [ ] Verify MathJax loads successfully (green checkmark in UI)

## Feature Testing

### 1. Chemistry Toolbar Display

- [ ] Navigate to Add Question page
- [ ] Verify both "📐 Math Symbols" and "🧪 Chemistry Symbols" tabs are visible
- [ ] Click on Chemistry tab - toolbar should display chemistry categories
- [ ] Click on Math tab - toolbar should display math categories
- [ ] Verify smooth tab switching animation

### 2. Chemistry Section Auto-Detection

- [ ] Create a section named "Chemistry" or "रसायन विज्ञान"
- [ ] Navigate to add question for that section
- [ ] Verify chemistry toolbar is automatically selected (active by default)
- [ ] Verify section name is displayed in the header

### 3. Symbol Insertion - Chemistry

- [ ] Click in the "Question Text" field
- [ ] Open "Common Elements & Ions" category
- [ ] Click on H₂O symbol
- [ ] Verify `\ce{H2O}` is inserted at cursor position
- [ ] Click on Na⁺ symbol
- [ ] Verify `\ce{Na+}` is inserted
- [ ] Test at least 3 symbols from each category:
  - [ ] Common Elements & Ions
  - [ ] Reaction Arrows & Symbols
  - [ ] Bonds & Structures
  - [ ] States & Conditions
  - [ ] Organic Chemistry
  - [ ] Thermodynamics & Energy
  - [ ] Equilibrium & Kinetics
  - [ ] Acids, Bases & Salts

### 4. Symbol Insertion - Options

- [ ] Click in Option A field
- [ ] Insert chemistry symbols
- [ ] Verify insertion works correctly
- [ ] Repeat for Options B, C, D
- [ ] Test in Explanation field

### 5. Demo Data - Chemistry

- [ ] Click "🧪 Fill Chemistry Demo" button
- [ ] Verify chemistry question is filled in English fields
- [ ] Verify chemistry question is filled in Hindi fields
- [ ] Check that chemistry toolbar is automatically selected
- [ ] Verify all fields contain chemistry notation (`\ce{}`)

### 6. Demo Data - Math

- [ ] Click "🧮 Fill Math Demo" button
- [ ] Verify math question is filled
- [ ] Compare with previous math demo functionality

### 7. Preview Mode - Chemistry

- [ ] Fill in a chemistry question (or use demo)
- [ ] Click "👁️ Preview Mode"
- [ ] Verify chemical formulas render correctly:
  - [ ] H₂O displays with subscript
  - [ ] Na⁺ displays with superscript
  - [ ] SO₄²⁻ displays with both sub and superscript
  - [ ] Reaction arrows display correctly
- [ ] Switch to Hindi preview
- [ ] Verify chemistry renders in Hindi content

### 8. Mixed Notation (Math + Chemistry)

- [ ] Create a question with both math and chemistry:
  ```
  Calculate the molarity: \ce{NaCl}, mass = 5.85 g, volume = 100 mL
  Molar mass = $58.5$ g/mol
  ```
- [ ] Verify both render correctly in preview
- [ ] Test in options and explanations

### 9. Language Switching

- [ ] Fill chemistry content in English
- [ ] Switch to Hindi tab
- [ ] Fill chemistry content in Hindi
- [ ] Switch back to English
- [ ] Verify content persists
- [ ] Test preview in both languages

### 10. Toolbar Category Expansion

- [ ] Verify all categories start collapsed except first one
- [ ] Click on each category header
- [ ] Verify expand/collapse animation works
- [ ] Verify arrow icon rotates
- [ ] Test rapid clicking (no visual glitches)

### 11. Wrap with Math Delimiters

- [ ] Type some text: "H2O + O2"
- [ ] Select the text
- [ ] Click "Inline Math" button
- [ ] Verify text is wrapped: `\(H2O + O2\)`
- [ ] Type chemistry notation
- [ ] Select and click "Display Math"
- [ ] Verify wrapped with `$$`

### 12. Form Validation

- [ ] Leave chemistry question blank
- [ ] Try to submit
- [ ] Verify validation error appears
- [ ] Fill valid chemistry question
- [ ] Verify submission works

### 13. Image Upload with Chemistry

- [ ] Fill chemistry question
- [ ] Upload an image
- [ ] Preview the question
- [ ] Verify both image and chemistry render
- [ ] Remove image
- [ ] Verify chemistry still works

### 14. Save & Continue

- [ ] Fill complete chemistry question
- [ ] Click "Save & Add Next"
- [ ] Verify question is saved
- [ ] Verify form resets
- [ ] Verify chemistry toolbar remains active if chemistry section

### 15. Responsive Design

- [ ] Resize browser to mobile width (< 768px)
- [ ] Verify toolbar buttons are smaller
- [ ] Verify tabs are still usable
- [ ] Verify symbols are still clickable
- [ ] Test on actual mobile device if possible

## Browser Testing

- [ ] Chrome/Edge (Chromium)
- [ ] Firefox
- [ ] Safari (if available)

## Console Checks

- [ ] No JavaScript errors
- [ ] No MathJax errors
- [ ] Verify "MathJax is ready" log message
- [ ] Check for successful section data fetch
- [ ] Check for mhchem package loading

## Performance Testing

- [ ] Page loads within 3 seconds
- [ ] Toolbar switching is instant
- [ ] Preview rendering completes within 1 second
- [ ] No lag when typing in text fields
- [ ] No memory leaks (check dev tools)

## Accessibility Testing

- [ ] Tab navigation works through toolbar
- [ ] Buttons have proper focus states
- [ ] Tooltips appear on hover
- [ ] Screen reader can read button labels
- [ ] Color contrast is sufficient

## Edge Cases

- [ ] Very long chemical formula (50+ characters)
- [ ] Multiple equations in single field
- [ ] Special characters in chemistry notation
- [ ] Empty \ce{} command
- [ ] Nested notation attempts
- [ ] Copy-paste chemistry notation
- [ ] Undo/Redo functionality

## Documentation Verification

- [ ] README.md updated correctly
- [ ] CHEMISTRY_GUIDE.md is accurate
- [ ] CHEMISTRY_QUICK_REFERENCE.md examples work
- [ ] IMPLEMENTATION_SUMMARY.md is complete

## Bug Tracking Template

If you find a bug, document it:

**Bug #:** **\_
**Severity:** [ ] Critical [ ] High [ ] Medium [ ] Low
**Description:** ****************\_******************
**Steps to Reproduce:**

1. ***
2. ***
3. ***
   **Expected Result:** ****************\_\_\_****************
   **Actual Result:** ****************\_\_\_****************
   **Browser/Device:** ****************\_\_\_****************
   **Screenshot:** (if applicable)
   **Console Errors:** ****************\_\_\_****************

---

## Test Results Summary

**Date Tested:** ******\_\_******
**Tested By:** ******\_\_******
**Browser:** ******\_\_******
**OS:** ******\_\_******

**Total Tests:** **_
**Passed:** _**
**Failed:** **_
**Blocked:** _**

**Overall Status:** [ ] PASS [ ] FAIL [ ] NEEDS WORK

**Notes:**

---

---

---

**Sign-off:** ********\_******** Date: **\_\_\_**
