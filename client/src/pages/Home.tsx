import { Link } from 'wouter';
import Navigation from '@/components/Navigation';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const modules = [
    {
      id: 1,
      title: 'Module 1: Web Programming Basics',
      description: 'Explore the foundational concepts of web programming, including the internet architecture, web protocols, and the essential role of web development in modern applications.',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663783271386/7S4zKyPAeaBz5YSYuxD5mt/module1-web-basics-3rYNFgKPqNne6MfxAGvC2W.webp',
      href: '/module1',
    },
    {
      id: 2,
      title: 'Module 2: Hypertext Markup Language',
      description: 'Master the fundamentals of HTML, learning how to structure web pages with semantic markup, create forms, links, and build the foundation for all web content.',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663783271386/7S4zKyPAeaBz5YSYuxD5mt/module2-html-LFXnUMQFxtHYhByzN7Wmxx.webp',
      href: '/module2',
    },
    {
      id: 3,
      title: 'Module 3: Cascading Style Sheets',
      description: 'Discover the art of styling with CSS, mastering selectors, layouts, responsive design, and creating beautiful, accessible web experiences.',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663783271386/7S4zKyPAeaBz5YSYuxD5mt/module3-css-DyciJwZ4fvXnTdkVUgPXUN.webp',
      href: '/module3',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-green-100">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-16 md:py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        </div>

        <div className="container relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-700 leading-tight">
              Web Programming <span className="text-purple-400">Essentials</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Embark on a journey through the fundamentals of web development. Learn HTML, CSS, and the essential concepts that power the modern web.
            </p>
            <div className="pt-4">
              <a href="#modules" className="inline-block px-8 py-4 bg-purple-300 hover:bg-purple-400 text-slate-700 font-semibold rounded-lg transition-smooth shadow-sm hover:shadow-md">
                Explore Modules
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Modules Section */}
      <section id="modules" className="py-16 md:py-24 lg:py-32 bg-white/40 backdrop-blur-sm">
        <div className="container">
          <div className="text-center mb-16 md:mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-700 mb-4">
              Course Modules
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-purple-300 to-pink-300 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
            {modules.map((module) => (
              <Link key={module.id} href={module.href}>
                <a className="group block h-full">
                  <div className="h-full bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-smooth duration-300 flex flex-col">
                    {/* Image */}
                    <div className="relative h-48 md:h-56 overflow-hidden bg-gradient-to-br from-purple-100 to-pink-100">
                      <img
                        src={module.image}
                        alt={module.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>

                    {/* Content */}
                    <div className="flex-1 p-6 md:p-8 flex flex-col">
                      <h3 className="text-xl md:text-2xl font-bold text-slate-700 mb-3 group-hover:text-purple-400 transition-colors">
                        {module.title}
                      </h3>
                      <p className="text-slate-600 leading-relaxed flex-1 mb-4">
                        {module.description}
                      </p>
                      <div className="flex items-center gap-2 text-purple-400 font-semibold group-hover:gap-3 transition-all">
                        Learn More
                        <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </a>
              </Link>
            ))}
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
