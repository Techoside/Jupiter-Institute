import React, { useEffect, useRef } from "react";
import { useMathJax } from "../hooks/useMathJax";

/**
 * MathJax component for rendering mathematical expressions
 * @param {Object} props
 * @param {string} props.children - The TeX/LaTeX expression to render
 * @param {boolean} props.display - Whether to render in display mode (block) or inline mode
 * @param {string} props.className - Additional CSS classes
 * @param {Object} props.style - Additional inline styles
 */
const MathJax = ({
  children,
  display = false,
  className = "",
  style = {},
  ...props
}) => {
  const elementRef = useRef(null);
  const { mathJaxLoaded, typesetMath } = useMathJax();

  useEffect(() => {
    if (mathJaxLoaded && elementRef.current && children) {
      // Delay to ensure DOM is updated
      const timer = setTimeout(() => {
        typesetMath(elementRef.current).catch((error) => {
          console.error("Failed to typeset math:", error);
        });
      }, 10);

      return () => clearTimeout(timer);
    }
  }, [children, mathJaxLoaded, typesetMath, display]);

  if (!children) {
    return null;
  }

  // Wrap expression based on display mode
  const wrappedExpression = display ? `\\[${children}\\]` : `\\(${children}\\)`;

  return (
    <span
      ref={elementRef}
      className={`mathjax-expression ${
        display ? "mathjax-display" : "mathjax-inline"
      } ${className}`}
      style={style}
      {...props}
    >
      {wrappedExpression}
    </span>
  );
};

/**
 * MathJax container component for rendering content with embedded math
 * @param {Object} props
 * @param {string|React.ReactNode} props.children - Content with embedded TeX expressions
 * @param {string} props.className - Additional CSS classes
 * @param {Object} props.style - Additional inline styles
 */
export const MathJaxContainer = ({
  children,
  className = "",
  style = {},
  ...props
}) => {
  const elementRef = useRef(null);
  const { mathJaxLoaded, typesetMath } = useMathJax();

  useEffect(() => {
    if (mathJaxLoaded && elementRef.current && window.MathJax && window.MathJax.typesetPromise) {
      console.log("MathJaxContainer: Typesetting triggered");

      // Clear previous typesetting first
      if (window.MathJax.typesetClear) {
        try {
          window.MathJax.typesetClear([elementRef.current]);
        } catch (e) {
          console.warn("Failed to clear typesetting:", e);
        }
      }

      // Delay to ensure DOM is updated
      const timer = setTimeout(() => {
        if (elementRef.current && window.MathJax && window.MathJax.typesetPromise) {
          console.log("Calling typesetPromise...");
          window.MathJax.typesetPromise([elementRef.current])
            .then(() => {
              console.log("MathJax typesetting successful!");
            })
            .catch((error) => {
              console.error("Failed to typeset math container:", error);
            });
        }
      }, 100);

      return () => clearTimeout(timer);
    } else if (!mathJaxLoaded) {
      console.log("MathJaxContainer: Waiting for MathJax to load...");
    }
  }, [children, mathJaxLoaded, typesetMath]);

  return (
    <div
      ref={elementRef}
      className={`mathjax-container ${className}`}
      style={style}
      {...props}
    >
      {children}
    </div>
  );
};

export default MathJax;
