import Navigation from '@/components/Navigation';

export default function Module2() {
  const htmlTags = [
    { tag: '&lt;html&gt;', purpose: 'Root element of an HTML document' },
    { tag: '&lt;head&gt;', purpose: 'Contains metadata and document information' },
    { tag: '&lt;body&gt;', purpose: 'Contains the visible page content' },
    { tag: '&lt;h1&gt; - &lt;h6&gt;', purpose: 'Heading elements (h1 is largest, h6 is smallest)' },
    { tag: '&lt;p&gt;', purpose: 'Paragraph element' },
    { tag: '&lt;a&gt;', purpose: 'Hyperlink element for navigation' },
    { tag: '&lt;img&gt;', purpose: 'Image element for embedding images' },
    { tag: '&lt;div&gt;', purpose: 'Generic container for grouping content' },
    { tag: '&lt;span&gt;', purpose: 'Inline container for styling text' },
    { tag: '&lt;form&gt;', purpose: 'Container for user input elements' },
    { tag: '&lt;input&gt;', purpose: 'Input field for user data entry' },
    { tag: '&lt;button&gt;', purpose: 'Clickable button element' },
  ];

  const keyConcepts = [
    'Understanding HTML structure and semantic markup',
    'Creating proper document hierarchy with heading tags',
    'Working with text formatting and emphasis tags',
    'Building hyperlinks and navigation structures',
    'Embedding images and media content',
    'Creating and validating HTML forms',
    'Using semantic HTML5 elements (header, nav, section, article, footer)',
    'Implementing accessibility best practices',
    'Understanding attributes and their purposes',
    'Validating HTML code for standards compliance',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-green-100">
      <Navigation />

      {/* Hero Section */}
      <section className="py-12 md:py-16 lg:py-20 bg-white/40 backdrop-blur-sm border-b border-white/20">
        <div className="container">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-700 mb-4">
            Module 2: HTML
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl">
            Master the building blocks of web pages. Learn HTML structure, semantic markup, and how to create accessible, well-formed web documents.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 md:py-16 lg:py-20">
        <div className="container">
          {/* Module Image */}
          <div className="mb-12 md:mb-16">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663783271386/7S4zKyPAeaBz5YSYuxD5mt/module2-html-LFXnUMQFxtHYhByzN7Wmxx.webp"
              alt="HTML Module"
              className="w-full rounded-2xl shadow-lg"
            />
          </div>

          {/* Content Grid */}
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 mb-16 md:mb-20">
            {/* Left Column - Introduction */}
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-slate-700 mb-4">
                  What is HTML?
                </h2>
                <p className="text-slate-600 leading-relaxed mb-4">
                  HTML (HyperText Markup Language) is the standard markup language used to create web pages. It provides the structure and content of websites, defining elements like headings, paragraphs, links, images, and forms.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  In this module, you will learn how to write clean, semantic HTML that creates accessible and well-structured web documents. You will understand the purpose of different tags and how to use them correctly.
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
                    <span className="font-semibold text-slate-700">12 hours</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-slate-200">
                    <span className="text-slate-600">Tags Covered:</span>
                    <span className="font-semibold text-slate-700">12+ tags</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Difficulty:</span>
                    <span className="font-semibold text-slate-700">Beginner</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Common HTML Tags Table */}
          <div className="mb-16 md:mb-20">
            <h2 className="text-3xl font-bold text-slate-700 mb-8">Common HTML Tags</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-pink-100/50 border-b-2 border-pink-200">
                    <th className="px-6 py-4 text-left font-bold text-slate-700">Tag</th>
                    <th className="px-6 py-4 text-left font-bold text-slate-700">Purpose</th>
                  </tr>
                </thead>
                <tbody>
                  {htmlTags.map((item, idx) => (
                    <tr key={idx} className="border-b border-slate-200 hover:bg-white/50 transition-colors">
                      <td className="px-6 py-4 font-mono text-sm text-purple-600 font-semibold">{item.tag}</td>
                      <td className="px-6 py-4 text-slate-600">{item.purpose}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Key Concepts - Ordered List */}
          <div>
            <h2 className="text-3xl font-bold text-slate-700 mb-8">Key Concepts to Master</h2>
            <div className="space-y-4">
              {keyConcepts.map((concept, idx) => (
                <div key={idx} className="flex gap-4 items-start bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-pink-300 flex items-center justify-center text-slate-700 font-bold text-sm">
                    {idx + 1}
                  </div>
                  <p className="text-slate-700 leading-relaxed pt-1">{concept}</p>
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
