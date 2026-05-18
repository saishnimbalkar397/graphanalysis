import { useState, useEffect, useRef } from 'react'
import { analyzeFunction, calculateIntegral } from './components/utils/mathEngine'
import Sidebar from './components/Sidebar'
import GraphCanvas from './components/GraphCanvas' 

function App() {
  const [primaryFunc, setPrimaryFunc] = useState('x^2')
  const [displayedPrimaryFunc, setDisplayedPrimaryFunc] = useState('x^2')
  const [analysis, setAnalysis] = useState(null)
  const [activeTab, setActiveTab] = useState('functions')
  const [lowerBound, setLowerBound] = useState('-2')
  const [upperBound, setUpperBound] = useState('2')
  const [displayedLowerBound, setDisplayedLowerBound] = useState('')
  const [displayedUpperBound, setDisplayedUpperBound] = useState('')
  const [integralArea, setIntegralArea] = useState(null)
  const calculatorRef = useRef(null)

  const handleCompute = () => {
    // Auto-fix common syntax issues
    let fixedPrimary = primaryFunc.trim()
    
    // Auto-add parentheses for common functions
    fixedPrimary = fixedPrimary.replace(/\b(sin|cos|tan|log|ln|sqrt|abs)\s*x\b/g, '$1(x)')
    
    console.log('Computing with:', fixedPrimary)
    
    setDisplayedPrimaryFunc(fixedPrimary)
    
    // Update integral bounds if provided
    if (lowerBound.trim() && upperBound.trim()) {
      setDisplayedLowerBound(lowerBound.trim())
      setDisplayedUpperBound(upperBound.trim())
      
      // Calculate area using Trapezoidal Rule
      const result = calculateIntegral(fixedPrimary, lowerBound.trim(), upperBound.trim())
      setIntegralArea(result)
    } else {
      setDisplayedLowerBound('')
      setDisplayedUpperBound('')
      setIntegralArea(null)
    }
    
    const results = analyzeFunction(fixedPrimary)
    setAnalysis(results)
  }

  useEffect(() => {
    // Initial computation
    const results = analyzeFunction(primaryFunc)
    setAnalysis(results)
  }, [])

  return (
    <div className="flex h-screen overflow-hidden bg-gray-900">
      <Sidebar
        primaryFunc={primaryFunc}
        setPrimaryFunc={setPrimaryFunc}
        analysis={analysis}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onCompute={handleCompute}
        lowerBound={lowerBound}
        setLowerBound={setLowerBound}
        upperBound={upperBound}
        setUpperBound={setUpperBound}
        integralArea={integralArea}
      />
      <GraphCanvas
        primaryFunc={displayedPrimaryFunc}
        lowerBound={displayedLowerBound}
        upperBound={displayedUpperBound}
        calculatorRef={calculatorRef}
      />
    </div>
  )
}

export default App
