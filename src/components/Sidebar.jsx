import React from 'react'

export default function Sidebar({ 
  primaryFunc, 
  setPrimaryFunc, 
  analysis,
  activeTab,
  setActiveTab,
  onCompute,
  lowerBound,
  setLowerBound,
  upperBound,
  setUpperBound,
  integralArea
}) {
  return (
    <div className="w-96 bg-gray-800 border-r border-gray-700 flex flex-col h-screen overflow-y-auto">
      {/* Header */}
      <div className="p-6 border-b border-gray-700">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
  Graph<span className="text-blue-400">Analysis</span>
</h1>
        
        
        
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-700">
        <button
          onClick={() => setActiveTab('functions')}
          className={`flex-1 px-4 py-3 text-sm font-medium ${
            activeTab === 'functions'
              ? 'text-blue-400 border-b-2 border-blue-400'
              : 'text-gray-400 hover:text-gray-300'
          }`}
        >
          Functions
        </button>
        <button
          onClick={() => setActiveTab('properties')}
          className={`flex-1 px-4 py-3 text-sm font-medium ${
            activeTab === 'properties'
              ? 'text-blue-400 border-b-2 border-blue-400'
              : 'text-gray-400 hover:text-gray-300'
          }`}
        >
          Properties
        </button>
        <button
          onClick={() => setActiveTab('calculus')}
          className={`flex-1 px-4 py-3 text-sm font-medium ${
            activeTab === 'calculus'
              ? 'text-blue-400 border-b-2 border-blue-400'
              : 'text-gray-400 hover:text-gray-300'
          }`}
        >
          Calculus
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 p-6 space-y-6">
        {activeTab === 'functions' && (
          <>
            {/* Primary Function */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Function f(x)
              </label>
              <input
                type="text"
                value={primaryFunc}
                onChange={(e) => setPrimaryFunc(e.target.value)}
                className="w-full px-4 py-2 bg-gray-900 border border-gray-600 rounded text-white focus:outline-none focus:border-blue-500"
                placeholder="e.g., x^2, sin(x), e^x"
              />
              <div className="flex items-center mt-2">
                <div className="w-3 h-3 rounded-full bg-blue-500 mr-2"></div>
                <span className="text-xs text-gray-400">Blue line on graph</span>
              </div>
              <p className="text-xs text-yellow-400 mt-2">
                💡 Use parentheses: sin(x), cos(x), sqrt(x), log(x)
              </p>
            </div>

            {/* Inverse Note */}
            <div className="bg-gray-900 border border-gray-700 rounded p-4">
              <div className="flex items-center mb-2">
                <div className="w-3 h-3 rounded-full bg-red-500 mr-2"></div>
                <span className="text-sm font-medium text-gray-300">Inverse f⁻¹(x)</span>
              </div>
              <p className="text-xs text-gray-400">
                Automatically rendered as implicit curve (red line)
              </p>
            </div>

            {/* Compute Button */}
            <button
              onClick={onCompute}
              className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded transition-colors"
            >
              Compute Graph
            </button>
          </>
        )}

        {activeTab === 'properties' && analysis && (
          <div className="space-y-4">
            {/* Symmetry */}
            <div className="bg-gray-900 border border-gray-700 rounded p-4">
              <h3 className="text-sm font-semibold text-white mb-2">Symmetry</h3>
              <p className="text-lg font-bold text-blue-400">{analysis.symmetry}</p>
              <p className="text-xs text-gray-400 mt-1">
                {analysis.symmetry === 'Even' && 'f(x) = f(-x)'}
                {analysis.symmetry === 'Odd' && 'f(-x) = -f(x)'}
                {analysis.symmetry === 'Neither' && 'No symmetry detected'}
              </p>
            </div>

            {/* Injectivity */}
            <div className="bg-gray-900 border border-gray-700 rounded p-4">
              <h3 className="text-sm font-semibold text-white mb-2">Injectivity</h3>
              <p className="text-lg font-bold text-green-400">{analysis.injective}</p>
              <p className="text-xs text-gray-400 mt-1">
                {analysis.injective === 'One-to-One' 
                  ? 'Passes horizontal line test' 
                  : 'Fails horizontal line test'}
              </p>
            </div>

            {/* Continuity */}
            <div className="bg-gray-900 border border-gray-700 rounded p-4">
              <h3 className="text-sm font-semibold text-white mb-2">Continuity</h3>
              <p className="text-lg font-bold text-purple-400">{analysis.continuity}</p>
              <p className="text-xs text-gray-400 mt-1">
                {analysis.continuity === 'Continuous' 
                  ? 'No breaks or asymptotes detected' 
                  : 'Discontinuities found in domain'}
              </p>
            </div>
          </div>
        )}

        {activeTab === 'calculus' && (
          <div className="space-y-4">
            <div className="bg-gray-900 border border-gray-700 rounded p-4">
              <h3 className="text-sm font-semibold text-white mb-4">Area Under Curve</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-2">
                    Lower Bound (a)
                  </label>
                  <input
                    type="text"
                    value={lowerBound}
                    onChange={(e) => setLowerBound(e.target.value)}
                    className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded text-white text-sm focus:outline-none focus:border-blue-500"
                    placeholder="e.g., -2"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-2">
                    Upper Bound (b)
                  </label>
                  <input
                    type="text"
                    value={upperBound}
                    onChange={(e) => setUpperBound(e.target.value)}
                    className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded text-white text-sm focus:outline-none focus:border-blue-500"
                    placeholder="e.g., 2"
                  />
                </div>

                <p className="text-xs text-gray-400">
                  The shaded region shows the definite integral ∫ᵃᵇ f(x) dx
                </p>
              </div>
            </div>

            {/* Display calculated area */}
            {integralArea && (
              <div className={`bg-gray-900 border rounded p-4 ${
                integralArea.error ? 'border-red-500' : 'border-green-500'
              }`}>
                <h3 className="text-sm font-semibold text-white mb-2">
                  Calculated Area
                </h3>
                <p className={`text-2xl font-bold ${
                  integralArea.error ? 'text-red-400' : 'text-green-400'
                }`}>
                  {integralArea.area}
                </p>
                {!integralArea.error && (
                  <p className="text-xs text-gray-400 mt-2">
                    Using Trapezoidal Rule (n=100)
                  </p>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-6 border-t border-gray-700">
       
      </div>
    </div>
  )
}
