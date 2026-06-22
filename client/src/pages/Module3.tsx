import Navigation from '@/components/Navigation';
import { Volume2 } from 'lucide-react';

export default function Module3() {
  const cssProperties = [
    { property: 'color', description: 'Sets the text color of an element' },
    { property: 'background-color', description: 'Sets the background color of an element' },
    { property: 'font-size', description: 'Controls the size of text' },
    { property: 'font-family', description: 'Specifies the typeface for text' },
    { property: 'margin', description: 'Sets the outer spacing around an element' },
    { property: 'padding', description: 'Sets the inner spacing inside an element' },
    { property: 'border', description: 'Defines the border around an element' },
    { property: 'width', description: 'Sets the width of an element' },
    { property: 'height', description: 'Sets the height of an element' },
    { property: 'display', description: 'Controls how an element is displayed (block, inline, flex, grid)' },
    { property: 'position', description: 'Controls element positioning (static, relative, absolute, fixed)' },
    { property: 'box-shadow', description: 'Adds shadow effects to elements' },
  ];

  const topics = [
    'CSS Selectors (element, class, ID, attribute, pseudo-classes)',
    'The CSS Box Model (margin, border, padding, content)',
    'Typography and Font Styling',
    'Colors and Backgrounds',
    'Flexbox Layout System',
    'CSS Grid Layout',
    'Responsive Design and Media Queries',
    'CSS Transitions and Animations',
    'Positioning and Stacking Context',
    'CSS Variables and Custom Properties',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-green-100">
      <Navigation />

      {/* Hero Section */}
      <section className="py-12 md:py-16 lg:py-20 bg-white/40 backdrop-blur-sm border-b border-white/20">
        <div className="container">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-700 mb-4">
            Module 3: CSS
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl">
            Transform your web pages with beautiful styling. Learn CSS selectors, layouts, responsive design, and create visually stunning web experiences.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 md:py-16 lg:py-20">
        <div className="container">
          {/* Module Image */}
          <div className="mb-12 md:mb-16">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663783271386/7S4zKyPAeaBz5YSYuxD5mt/module3-css-DyciJwZ4fvXnTdkVUgPXUN.webp"
              alt="CSS Module"
              className="w-full rounded-2xl shadow-lg"
            />
          </div>

          {/* Content Grid */}
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 mb-16 md:mb-20">
            {/* Left Column - Introduction */}
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-slate-700 mb-4">
                  The Power of CSS
                </h2>
                <p className="text-slate-600 leading-relaxed mb-4">
                  CSS (Cascading Style Sheets) is the language used to style and layout web pages. It separates content from presentation, allowing you to create beautiful, responsive designs that work across all devices.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  In this module, you will master CSS fundamentals, learn modern layout techniques like Flexbox and Grid, and discover how to create responsive designs that adapt to any screen size.
                </p>
              </div>
            </div>

            {/* Right Column - Module Details */}
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-8 shadow-sm">
                <h3 className="text-2xl font-bold text-slate-700 mb-4">Module Details</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center pb-3 border-b border-slate-200">
                    <span className="text-slate-600">Duration:</span>
                    <span className="font-semibold text-slate-700">14 hours</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-slate-200">
                    <span className="text-slate-600">Properties:</span>
                    <span className="font-semibold text-slate-700">12+ properties</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Difficulty:</span>
                    <span className="font-semibold text-slate-700">Intermediate</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Audio Player Section */}
          <div className="mb-16 md:mb-20 bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-8 md:p-12 shadow-md">
            <div className="flex items-center gap-4 mb-6">
              <Volume2 className="text-purple-500" size={32} />
              <h2 className="text-2xl md:text-3xl font-bold text-slate-700">
                Learning Resource Audio
              </h2>
            </div>
            <p className="text-slate-600 mb-6">
              Listen to this calming audio guide while studying CSS concepts. This resource provides a serene learning environment to help you focus and absorb the material.
            </p>
            <audio
              controls
              className="w-full rounded-lg shadow-sm"
              style={{
                accentColor: '#d8b4fe',
              }}
            >
              <source src="/manus-storage/learning-resource-audio_21863d41.wav" type="audio/wav" />
              Your browser does not support the audio element.
            </audio>
          </div>

          {/* CSS Properties Table */}
          <div className="mb-16 md:mb-20">
            <h2 className="text-3xl font-bold text-slate-700 mb-8">Essential CSS Properties</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-green-100/50 border-b-2 border-green-200">
                    <th className="px-6 py-4 text-left font-bold text-slate-700">Property</th>
                    <th className="px-6 py-4 text-left font-bold text-slate-700">Description</th>
                  </tr>
                </thead>
                <tbody>
                  {cssProperties.map((item, idx) => (
                    <tr key={idx} className="border-b border-slate-200 hover:bg-white/50 transition-colors">
                      <td className="px-6 py-4 font-mono text-sm text-green-600 font-semibold">{item.property}</td>
                      <td className="px-6 py-4 text-slate-600">{item.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Topics List */}
          <div>
            <h2 className="text-3xl font-bold text-slate-700 mb-8">Topics Covered</h2>
            <div className="space-y-4">
              {topics.map((topic, idx) => (
                <div key={idx} className="flex gap-4 items-start bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-300 flex items-center justify-center text-slate-700 font-bold text-sm">
                    {idx + 1}
                  </div>
                  <p className="text-slate-700 leading-relaxed pt-1">{topic}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-700/5 border-t border-slate-200/20 py-8">
        <div className="container text-center text-slate-600">
          <p>© 2024 Web Programming Course. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
