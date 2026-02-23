import React from 'react';
import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import 'katex/dist/contrib/mhchem.min.js';

/**
 * Component to render mixed content containing both text and LaTeX formulas
 * Handles inline LaTeX: \(...\) or $...$
 * Handles block LaTeX: $$...$$
 */
const MixedContentRenderer = ({ content }) => {
  if (!content) return null;

  try {
    const parts = [];
    let lastIndex = 0;
    const text = content;

    // Regular expressions to match LaTeX patterns
    // Match $$...$$ for display (block) mode
    const blockRegex = /\$\$([\s\S]+?)\$\$/g;
    // Match \(...\) or $...$ for inline mode
    const inlineRegex = /\\\(([\s\S]+?)\\\)|\$([^$]+?)\$/g;

    // First, find all block math expressions
    const blockMatches = [];
    let blockMatch;
    while ((blockMatch = blockRegex.exec(text)) !== null) {
      blockMatches.push({
        type: 'block',
        start: blockMatch.index,
        end: blockMatch.index + blockMatch[0].length,
        latex: blockMatch[1].trim()
      });
    }

    // Then find all inline math expressions (excluding block math regions)
    const inlineMatches = [];
    let inlineMatch;
    while ((inlineMatch = inlineRegex.exec(text)) !== null) {
      const start = inlineMatch.index;
      const end = start + inlineMatch[0].length;
      
      // Check if this match is inside a block math region
      const insideBlock = blockMatches.some(block => 
        start >= block.start && end <= block.end
      );
      
      if (!insideBlock) {
        inlineMatches.push({
          type: 'inline',
          start: start,
          end: end,
          latex: (inlineMatch[1] || inlineMatch[2]).trim()
        });
      }
    }

    // Combine and sort all matches
    const allMatches = [...blockMatches, ...inlineMatches].sort((a, b) => a.start - b.start);

    // Build the parts array with text and math components
    allMatches.forEach((match, index) => {
      // Add text before this match
      if (lastIndex < match.start) {
        const textContent = text.substring(lastIndex, match.start);
        if (textContent) {
          parts.push(<span key={`text-${index}`}>{textContent}</span>);
        }
      }

      // Add the math component
      try {
        if (match.type === 'block') {
          parts.push(
            <div key={`math-${index}`} style={{ margin: '10px 0' }}>
              <BlockMath
                math={match.latex}
                errorColor="#cc0000"
                strict={false}
                trust={true}
                throwOnError={false}
              />
            </div>
          );
        } else {
          parts.push(
            <InlineMath
              key={`math-${index}`}
              math={match.latex}
              errorColor="#cc0000"
              strict={false}
              trust={true}
              throwOnError={false}
            />
          );
        }
      } catch (error) {
        console.error('KaTeX rendering error:', error);
        parts.push(
          <span key={`error-${index}`} style={{ color: 'red' }}>
            [Math Error: {match.latex}]
          </span>
        );
      }

      lastIndex = match.end;
    });

    // Add any remaining text after the last match
    if (lastIndex < text.length) {
      const textContent = text.substring(lastIndex);
      if (textContent) {
        parts.push(<span key="text-final">{textContent}</span>);
      }
    }

    // If no matches found, return the plain text
    if (parts.length === 0) {
      return <span>{text}</span>;
    }

    return <>{parts}</>;
  } catch (error) {
    console.error('Content rendering error:', error);
    return <span>{content}</span>;
  }
};

export default MixedContentRenderer;
