import React, { useState } from 'react';

const CustomTShirtPage = () => {
  const [customText, setCustomText] = useState('YOUR TEXT');
  const [shirtColor, setShirtColor] = useState('#F3F4F6'); // Default light gray
  const [textColor, setTextColor] = useState('#111827');  // Default dark gray

  return (
    <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Left Column: Live Preview Area */}
        <div className="bg-gray-50 rounded-2xl p-8 flex items-center justify-center relative shadow-inner border border-gray-100">
          <div className="relative w-full max-w-sm">
            {/* Simple T-Shirt SVG */}
            <svg viewBox="0 0 100 100" className="w-full h-auto drop-shadow-md">
              <path 
                d="M 25 15 Q 50 30 75 15 L 95 35 L 80 45 L 80 90 L 20 90 L 20 45 L 5 35 Z" 
                fill={shirtColor} 
                stroke="#E5E7EB" 
                strokeWidth="1"
                className="transition-colors duration-300 ease-in-out"
              />
              {/* Overlay Text */}
              <text 
                x="50%" 
                y="55%" 
                textAnchor="middle" 
                fill={textColor} 
                fontSize="8" 
                fontFamily="sans-serif" 
                fontWeight="bold"
                dominantBaseline="middle"
                className="transition-colors duration-300 ease-in-out pointer-events-none"
              >
                {customText || 'YOUR TEXT'}
              </text>
            </svg>
          </div>
        </div>

        {/* Right Column: Product Details & Controls */}
        <div className="flex flex-col space-y-6">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Custom T-shirt</h1>
            <p className="text-xl text-gray-500 mt-2">$21.00</p>
          </div>

          <div className="space-y-4">
            {/* Text Input */}
            <div>
              <label htmlFor="custom-text" className="block text-sm font-medium text-gray-700 mb-1">
                Custom Text
              </label>
              <input
                type="text"
                id="custom-text"
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                maxLength={20}
                placeholder="Enter your design text..."
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow"
              />
            </div>

            {/* Shirt Color Picker */}
            <div className="flex items-center space-x-4">
              <label htmlFor="shirt-color" className="block text-sm font-medium text-gray-700 w-24">
                Shirt Color
              </label>
              <input
                type="color"
                id="shirt-color"
                value={shirtColor}
                onChange={(e) => setShirtColor(e.target.value)}
                className="h-10 w-14 rounded cursor-pointer border-0 p-0"
              />
            </div>

            {/* Text Color Picker */}
            <div className="flex items-center space-x-4">
              <label htmlFor="text-color" className="block text-sm font-medium text-gray-700 w-24">
                Text Color
              </label>
              <input
                type="color"
                id="text-color"
                value={textColor}
                onChange={(e) => setTextColor(e.target.value)}
                className="h-10 w-14 rounded cursor-pointer border-0 p-0"
              />
            </div>
          </div>

          {/* Checkout Action */}
          <div className="pt-6 border-t border-gray-200">
            <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5">
              Add to Cart
            </button>
            <p className="text-sm text-gray-500 text-center mt-4">Free shipping on orders over $50</p>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default CustomTShirtPage;