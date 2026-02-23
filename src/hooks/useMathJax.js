import { useState, useEffect, useCallback } from "react";

/**
 * Custom hook for MathJax integration
 * Provides MathJax loading, configuration, and typesetting functionality
 */
export const useMathJax = () => {
  const [mathJaxLoaded, setMathJaxLoaded] = useState(false);
  const [mathJaxError, setMathJaxError] = useState(null);

  // Initialize MathJax
  useEffect(() => {
    // Check if MathJax is already loaded and ready
    if (window.MathJax && window.MathJax.typesetPromise && window.mathJaxReady) {
      console.log("MathJax already loaded and ready");
      setMathJaxLoaded(true);
      return;
    }

    let checkInterval = null;
    let timeoutId = null;
    let isCleanedUp = false;

    // Wait for MathJax to load (it's loaded from index.html)
    const checkMathJax = () => {
      checkInterval = setInterval(() => {
        if (isCleanedUp) return;
        
        if (window.MathJax && window.MathJax.typesetPromise && window.MathJax.startup) {
          // Check if MathJax is fully initialized
          if (window.MathJax.startup.promise) {
            window.MathJax.startup.promise.then(() => {
              if (!isCleanedUp) {
                console.log("MathJax detected and fully ready");
                setMathJaxLoaded(true);
                clearInterval(checkInterval);
                clearTimeout(timeoutId);
              }
            }).catch((err) => {
              console.error("MathJax startup error:", err);
            });
          } else {
            // MathJax is ready without startup promise
            if (!isCleanedUp) {
              console.log("MathJax detected and ready");
              setMathJaxLoaded(true);
              clearInterval(checkInterval);
              clearTimeout(timeoutId);
            }
          }
        }
      }, 100);
    };

    checkMathJax();

    // Timeout after 15 seconds (increased from 10)
    timeoutId = setTimeout(() => {
      if (!isCleanedUp) {
        clearInterval(checkInterval);
        if (!window.MathJax || !window.MathJax.typesetPromise) {
          console.error("MathJax failed to load within timeout");
          setMathJaxError("MathJax loading timeout. Please refresh the page.");
        }
      }
    }, 15000);

    return () => {
      isCleanedUp = true;
      if (checkInterval) clearInterval(checkInterval);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  /**
   * Typeset mathematical expressions in the given elements
   * @param {Array|HTMLElement} elements - Elements to typeset (optional, defaults to document)
   * @returns {Promise} Promise that resolves when typesetting is complete
   */
  const typesetMath = useCallback(
    async (elements = null) => {
      if (!window.MathJax || !mathJaxLoaded) {
        console.warn("MathJax not ready for typesetting");
        return Promise.resolve();
      }

      try {
        // Clear previous typesetting if elements specified
        if (elements) {
          window.MathJax.typesetClear(
            Array.isArray(elements) ? elements : [elements]
          );
        }

        // Perform typesetting
        const elementsToTypeset = elements
          ? Array.isArray(elements)
            ? elements
            : [elements]
          : undefined;

        await window.MathJax.typesetPromise(elementsToTypeset);
        console.log("MathJax typesetting completed");
      } catch (error) {
        console.error("MathJax typesetting error:", error);
        throw error;
      }
    },
    [mathJaxLoaded]
  );

  /**
   * Clear typeset math from specific elements
   * @param {Array|HTMLElement} elements - Elements to clear
   */
  const clearMath = useCallback(
    (elements) => {
      if (!window.MathJax || !mathJaxLoaded) {
        return;
      }

      try {
        const elementsTooClear = Array.isArray(elements)
          ? elements
          : [elements];
        window.MathJax.typesetClear(elementsTooClear);
      } catch (error) {
        console.error("Error clearing MathJax:", error);
      }
    },
    [mathJaxLoaded]
  );

  /**
   * Convert TeX to SVG for preview purposes
   * @param {string} tex - TeX expression to convert
   * @param {boolean} display - Whether to render in display mode
   * @returns {string} SVG string
   */
  const texToSvg = useCallback(
    (tex, display = false) => {
      if (!window.MathJax || !mathJaxLoaded) {
        return tex;
      }

      try {
        const wrapper = window.MathJax.tex2svg(tex, { display });
        return wrapper.outerHTML;
      } catch (error) {
        console.error("Error converting TeX to SVG:", error);
        return tex;
      }
    },
    [mathJaxLoaded]
  );

  return {
    mathJaxLoaded,
    mathJaxError,
    typesetMath,
    clearMath,
    texToSvg,
  };
};

export default useMathJax;
