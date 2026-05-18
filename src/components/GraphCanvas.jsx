import { useEffect, useRef } from 'react'

export default function GraphCanvas({ primaryFunc, lowerBound, upperBound, calculatorRef }) {
  const containerRef = useRef(null)

  // Convert Math.js syntax to Desmos LaTeX syntax
  const convertToLatex = (expr) => {
    if (!expr) return ''
    
    let latex = expr
    // Add backslash for trig and math functions
    latex = latex.replace(/\b(sin|cos|tan|sec|csc|cot|arcsin|arccos|arctan|sinh|cosh|tanh|sqrt|ln|log|abs)\(/g, '\\$1(')
    // Convert ^ to proper exponent
    latex = latex.replace(/\^/g, '^')
    // Convert e^x to proper format
    latex = latex.replace(/\be\^/g, 'e^')
    
    return latex
  }

  useEffect(() => {
    if (!containerRef.current || calculatorRef.current) return

    // Initialize Desmos calculator
    const calculator = window.Desmos.GraphingCalculator(containerRef.current, {
      keypad: false,
      expressions: false,
      settingsMenu: false,
      zoomButtons: true,
      expressionsTopbar: false,
    })

    calculatorRef.current = calculator

    return () => {
      if (calculatorRef.current) {
        calculatorRef.current.destroy()
        calculatorRef.current = null
      }
    }
  }, [])

  useEffect(() => {
    if (!calculatorRef.current) return

    try {
      console.log('Updating graph with:', primaryFunc)
      
      // Clear previous expressions
      calculatorRef.current.setBlank()

      // Primary function f(x) - Blue
      if (primaryFunc && primaryFunc.trim()) {
        const latex = convertToLatex(primaryFunc)
        calculatorRef.current.setExpression({
          id: 'primary',
          latex: `y=${latex}`,
          color: '#3b82f6',
        })
        console.log('Primary function set:', latex)
      }

      // Inverse function (implicit) - Red
      if (primaryFunc && primaryFunc.trim()) {
        const inverseExpr = primaryFunc.replace(/x/g, 'y')
        const latex = convertToLatex(inverseExpr)
        calculatorRef.current.setExpression({
          id: 'inverse',
          latex: `x=${latex}`,
          color: '#ef4444',
        })
        console.log('Inverse function set')
      }

      // Area under curve (shaded region) using inequality
      if (primaryFunc && lowerBound && upperBound) {
        const latex = convertToLatex(primaryFunc)
        const a = lowerBound
        const b = upperBound
        
        // Shade the area under the curve using Desmos inequality format
        // a <= x <= b {0 <= y <= f(x)}
        calculatorRef.current.setExpression({
          id: 'integral-shade',
          latex: `${a}\\le x\\le${b}\\left\\{0\\le y\\le${latex}\\right\\}`,
          color: '#10b981',
          fillOpacity: 0.4,
        })
        
        // Add vertical lines at bounds
        calculatorRef.current.setExpression({
          id: 'bound-a',
          latex: `x=${a}`,
          color: '#10b981',
          lineStyle: window.Desmos.Styles.DASHED,
          lineWidth: 2,
        })
        
        calculatorRef.current.setExpression({
          id: 'bound-b',
          latex: `x=${b}`,
          color: '#10b981',
          lineStyle: window.Desmos.Styles.DASHED,
          lineWidth: 2,
        })
        
        console.log('Integral shading set from', a, 'to', b)
      }
    } catch (error) {
      console.error('Error updating graph:', error)
    }
  }, [primaryFunc, lowerBound, upperBound])

  return (
    <div className="flex-1 bg-gray-950">
      <div ref={containerRef} className="w-full h-full" />
    </div>
  )
}
