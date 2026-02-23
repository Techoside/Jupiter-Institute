import React from "react";
import { InlineMath, BlockMath } from "react-katex";
import "katex/dist/katex.min.css";

// Import mhchem extension for chemical equations
import "katex/dist/contrib/mhchem.js";

/**
 * MathRenderer Component
 * Renders text with KaTeX math expressions and chemical equations using react-katex
 *
 * Supported notations:
 * - Math (dollar signs): $...$ (inline) and $$...$$ (display)
 * - Math (LaTeX): \(...\) (inline) and \[...\] (display)
 * - Chemistry (mhchem): \ce{H2O}, \ce{CO2}, etc. (can be used with or without delimiters)
 *
 * Usage:
 * <MathRenderer text="The equation is \(E = mc^2\) and water is \ce{H2O}" />
 */
const MathRenderer = ({ text, className = "" }) => {
  if (!text) return null;

  // KaTeX options with mhchem support
  const katexOptions = {
    strict: false,
    trust: true, // CRITICAL: Required for chemistry equations
    throwOnError: false,
  };

  const parseAndRender = () => {
    const parts = [];
    let lastIndex = 0;
    const allMatches = [];

    // Find all display math blocks - both \[...\] and $$...$$
    const displayMathRegex1 = /\\\[([\s\S]*?)\\\]/g;
    const displayMathRegex2 = /\$\$([\s\S]*?)\$\$/g;
    let match;

    while ((match = displayMathRegex1.exec(text)) !== null) {
      allMatches.push({
        start: match.index,
        end: match.index + match[0].length,
        content: match[1],
        type: "display",
      });
    }

    while ((match = displayMathRegex2.exec(text)) !== null) {
      allMatches.push({
        start: match.index,
        end: match.index + match[0].length,
        content: match[1],
        type: "display",
      });
    }

    // Find all inline math blocks - both \(...\) and $...$
    const inlineMathRegex1 = /\\\(((?:[^\\]|\\(?!\)))*?)\\\)/g;
    const inlineMathRegex2 = /\$([^\$\n]+?)\$/g;

    while ((match = inlineMathRegex1.exec(text)) !== null) {
      const isInsideDisplay = allMatches.some(
        (dm) =>
          match.index >= dm.start &&
          match.index < dm.end &&
          dm.type === "display"
      );

      if (!isInsideDisplay) {
        allMatches.push({
          start: match.index,
          end: match.index + match[0].length,
          content: match[1],
          type: "inline",
        });
      }
    }

    while ((match = inlineMathRegex2.exec(text)) !== null) {
      const isInsideDisplay = allMatches.some(
        (dm) =>
          match.index >= dm.start &&
          match.index < dm.end &&
          dm.type === "display"
      );

      if (!isInsideDisplay) {
        allMatches.push({
          start: match.index,
          end: match.index + match[0].length,
          content: match[1],
          type: "inline",
        });
      }
    }

    // Find standalone chemistry commands - \ce{...} and \pu{...}
    const findChemCommands = (str) => {
      const chemMatches = [];
      const regex = /\\(ce|pu)\{/g;
      let match;

      while ((match = regex.exec(str)) !== null) {
        const startIndex = match.index;
        let braceCount = 1;
        let i = match.index + match[0].length;

        // Find matching closing brace
        while (i < str.length && braceCount > 0) {
          if (str[i] === "{" && str[i - 1] !== "\\") braceCount++;
          if (str[i] === "}" && str[i - 1] !== "\\") braceCount--;
          i++;
        }

        if (braceCount === 0) {
          chemMatches.push({
            start: startIndex,
            end: i,
            content: str.substring(startIndex, i),
            type: "chem",
          });
        }
      }
      return chemMatches;
    };

    const chemCommands = findChemCommands(text);
    chemCommands.forEach((chemMatch) => {
      const isInsideMath = allMatches.some(
        (m) => chemMatch.start >= m.start && chemMatch.start < m.end
      );

      if (!isInsideMath) {
        allMatches.push(chemMatch);
      }
    });

    // Sort all matches by position
    allMatches.sort((a, b) => a.start - b.start);

    // Build React components
    allMatches.forEach((matchItem, index) => {
      // Add text before the match
      if (matchItem.start > lastIndex) {
        parts.push(
          <span key={`text-${index}`}>
            {text.substring(lastIndex, matchItem.start)}
          </span>
        );
      }

      // Render math or chemistry using react-katex
      try {
        if (matchItem.type === "display") {
          parts.push(
            <BlockMath
              key={`math-${index}`}
              math={matchItem.content}
              errorColor="#cc0000"
              {...katexOptions}
            />
          );
        } else {
          // For inline and chemistry, use InlineMath
          parts.push(
            <InlineMath
              key={`math-${index}`}
              math={matchItem.content}
              errorColor="#cc0000"
              {...katexOptions}
            />
          );
        }
      } catch (e) {
        console.error("KaTeX rendering error:", e.message, matchItem.content);
        parts.push(
          <span key={`error-${index}`} className="math-error">
            {text.substring(matchItem.start, matchItem.end)}
          </span>
        );
      }

      lastIndex = matchItem.end;
    });

    // Add remaining text
    if (lastIndex < text.length) {
      parts.push(<span key="text-end">{text.substring(lastIndex)}</span>);
    }

    // If no math found, return original text
    return parts.length > 0 ? parts : text;
  };

  return <div className={`math-content ${className}`}>{parseAndRender()}</div>;
};

export default MathRenderer;
