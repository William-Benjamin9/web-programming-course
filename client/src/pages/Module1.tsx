import Navigation from '@/components/Navigation';

export default function Module1() {
  const topics = [
    'Understanding the Internet and World Wide Web',
    'Client-Server Architecture',
    'HTTP and HTTPS Protocols',
    'Web Browsers and Rendering Engines',
    'Domain Names and DNS',
    'Web Servers and Hosting',
    'Introduction to Web Development Tools',
    'Setting Up Your Development Environment',
  ];

  const contentTable = [
    { topic: 'Internet Fundamentals', duration: '2 hours', concepts: 'TCP/IP, DNS, Domains' },
    { topic: 'Web Architecture', duration: '3 hours', concepts: 'Client-Server, Requests/Responses' },
    { topic: 'Web Protocols', duration: '2.5 hours', concepts: 'HTTP, HTTPS, Status Codes' },
    { topic: 'Development Setup', duration: '1.5 hours', concepts: 'Editors, Browsers, Tools' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-green-100">
      <Navigation />

      {/* Hero Section */}
      <section className="py-12 md:py-16 lg:py-20 bg-white/40 backdrop-blur-sm border-b border-white/20">
        <div className="container">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-700 mb-4">
            Module 1: Web Programming Basics
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl">
            Discover the foundational concepts that power the web. Learn about internet architecture, protocols, and essential web development concepts.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 md:py-16 lg:py-20">
        <div className="container">
          {/* Module Image */}
          <div className="mb-12 md:mb-16">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663783271386/7S4zKyPAeaBz5YSYuxD5mt/module1-web-basics-3rYNFgKPqNne6MfxAGvC2W.webp"
              alt="Web Programming Basics"
              className="w-full rounded-2xl shadow-lg"
            />
          </div>

          {/* Content Grid */}
          <div className="grid md:grid-cols-2 gap-12 md:gap-16">
            {/* Left Column - Introduction */}
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-slate-700 mb-4">
                  Course Overview
                </h2>
                <p className="text-slate-600 leading-relaxed mb-4">
                  This module introduces you to the fundamental concepts of web programming. You will learn how the internet works, understand the client-server model, and explore the technologies that make the web possible.
                </p>
                <p className="text-slate-600 leading-relaxed">
                  By the end of this module, you will have a solid understanding of web architecture, protocols, and the tools needed to begin your web development journey.
                </p>
              </div>
            </div>

            {/* Right Column - Key Stats */}
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-8 shadow-sm">
                <h3 className="text-2xl font-bold text-slate-700 mb-4">Module Details</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center pb-3 border-b border-slate-200">
                    <span className="text-slate-600">Duration:</span>
                    <span className="font-semibold text-slate-700">10.5 hours</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-slate-200">
                    <span className="text-slate-600">Topics Covered:</span>
                    <span className="font-semibold text-slate-700">8 topics</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Difficulty:</span>
                    <span className="font-semibold text-slate-700">Beginner</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content Table */}
          <div className="mt-16 md:mt-20">
            <h2 className="text-3xl font-bold text-slate-700 mb-8">Content Breakdown</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-purple-100/50 border-b-2 border-purple-200">
                    <th className="px-6 py-4 text-left font-bold text-slate-700">Topic</th>
                    <th className="px-6 py-4 text-left font-bold text-slate-700">Duration</th>
                    <th className="px-6 py-4 text-left font-bold text-slate-700">Key Concepts</th>
                  </tr>
                </thead>
                <tbody>
                  {contentTable.map((row, idx) => (
                    <tr key={idx} className="border-b border-slate-200 hover:bg-white/50 transition-colors">
                      <td className="px-6 py-4 text-slate-700 font-semibold">{row.topic}</td>
                      <td className="px-6 py-4 text-slate-600">{row.duration}</td>
                      <td className="px-6 py-4 text-slate-600">{row.concepts}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Topics List */}
          <div className="mt-16 md:mt-20">
            <h2 className="text-3xl font-bold text-slate-700 mb-8">Topics Covered</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {topics.map((topic, idx) => (
                <div key={idx} className="flex gap-4 items-start bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-300 flex items-center justify-center text-slate-700 font-bold text-sm">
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
