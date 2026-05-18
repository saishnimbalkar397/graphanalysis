import { evaluate } from 'mathjs'

export function analyzeFunction(funcStr) {
  try {
    const symmetry = detectSymmetry(funcStr)
    const injective = detectInjectivity(funcStr)
    const continuity = detectContinuity(funcStr)

    return { symmetry, injective, continuity }
  } catch (error) {
    return {
      symmetry: 'Error',
      injective: 'Error',
      continuity: 'Error',
    }
  }
}

export function calculateIntegral(funcStr, a, b, n = 100) {
  try {
    const aNum = parseFloat(a)
    const bNum = parseFloat(b)
    
    if (isNaN(aNum) || isNaN(bNum)) {
      return { area: 'Invalid bounds', error: true }
    }
    
    if (aNum >= bNum) {
      return { area: 'a must be less than b', error: true }
    }
    
    // Trapezoidal Rule
    const h = (bNum - aNum) / n
    let sum = 0
    
    // First and last terms
    const y0 = evaluate(funcStr, { x: aNum })
    const yn = evaluate(funcStr, { x: bNum })
    
    if (typeof y0 !== 'number' || typeof yn !== 'number' || !isFinite(y0) || !isFinite(yn)) {
      return { area: 'Function undefined at bounds', error: true }
    }
    
    sum = y0 + yn
    
    // Middle terms
    for (let i = 1; i < n; i++) {
      const x = aNum + i * h
      const y = evaluate(funcStr, { x })
      
      if (typeof y !== 'number' || !isFinite(y)) {
        return { area: 'Function has discontinuities', error: true }
      }
      
      sum += 2 * y
    }
    
    const area = (h / 2) * sum
    
    return { 
      area: area.toFixed(4), 
      error: false 
    }
  } catch (error) {
    return { 
      area: 'Calculation error', 
      error: true 
    }
  }
}

function detectSymmetry(funcStr) {
  const samples = [-5, -3, -2, -1, -0.5, 0.5, 1, 2, 3, 5]
  let evenCount = 0
  let oddCount = 0
  let validSamples = 0

  for (const x of samples) {
    try {
      const fx = evaluate(funcStr, { x })
      const fNegX = evaluate(funcStr, { x: -x })

      if (typeof fx === 'number' && typeof fNegX === 'number' && 
          isFinite(fx) && isFinite(fNegX)) {
        validSamples++
        
        if (Math.abs(fx - fNegX) < 0.001) {
          evenCount++
        }
        if (Math.abs(fx + fNegX) < 0.001) {
          oddCount++
        }
      }
    } catch (e) {
      // Skip invalid points
    }
  }

  if (validSamples === 0) return 'Neither'
  
  const evenRatio = evenCount / validSamples
  const oddRatio = oddCount / validSamples

  if (evenRatio > 0.8) return 'Even'
  if (oddRatio > 0.8) return 'Odd'
  return 'Neither'
}

function detectInjectivity(funcStr) {
  const samples = []
  const yValues = []

  for (let x = -5; x <= 5; x += 0.5) {
    try {
      const y = evaluate(funcStr, { x })
      if (typeof y === 'number' && isFinite(y)) {
        samples.push({ x, y })
        yValues.push(y)
      }
    } catch (e) {
      // Skip invalid points
    }
  }

  // Check for duplicate y-values (horizontal line test)
  for (let i = 0; i < yValues.length; i++) {
    for (let j = i + 1; j < yValues.length; j++) {
      if (Math.abs(yValues[i] - yValues[j]) < 0.1) {
        return 'Many-to-One'
      }
    }
  }

  return 'One-to-One'
}

function detectContinuity(funcStr) {
  const samples = []

  for (let x = -10; x <= 10; x += 0.2) {
    try {
      const y = evaluate(funcStr, { x })
      if (typeof y === 'number' && isFinite(y)) {
        samples.push(y)
      } else {
        return 'Discontinuous'
      }
    } catch (e) {
      return 'Discontinuous'
    }
  }

  // Check for large jumps
  for (let i = 1; i < samples.length; i++) {
    if (Math.abs(samples[i] - samples[i - 1]) > 100) {
      return 'Discontinuous'
    }
  }

  return 'Continuous'
}
