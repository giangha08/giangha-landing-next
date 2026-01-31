'use client'

import Link from 'next/link'

const topics = [
  {
    icon: '📊',
    title: 'Product Metrics',
    description: 'Key metrics that guide products to success and how to measure what matters.',
  },
  {
    icon: '🎯',
    title: 'JTBD Framework',
    description: 'Job-to-be-done framework for simple, effective, accurate product management.',
  },
  {
    icon: '💡',
    title: 'Product Design',
    description: 'Design thinking approaches and UX principles for better user experiences.',
  },
  {
    icon: '📈',
    title: 'Digital Marketing',
    description: 'Growth strategies and marketing frameworks that drive real results.',
  },
  {
    icon: '👥',
    title: 'Customer Experience',
    description: 'Understanding and improving the customer journey end-to-end.',
  },
  {
    icon: '🔄',
    title: 'Design Thinking',
    description: 'Human-centered approaches to innovation and problem-solving.',
  },
]

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#topics', label: 'Topics' },
  { href: '#philosophy', label: 'Philosophy' },
]

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="text-xl font-bold text-gray-900 hover:text-gray-700 transition-colors">
              giangha.net
            </Link>
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-gray-600 hover:text-gray-900 transition-colors font-medium"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="https://giangha.substack.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors font-medium text-sm"
              >
                Newsletter
              </a>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="about" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <div className="w-24 h-24 mx-auto bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-full flex items-center justify-center text-3xl font-bold text-white shadow-xl">
              GH
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 text-balance">
            Giang Ha
          </h1>
          <p className="text-xl sm:text-2xl text-gray-600 mb-4 max-w-2xl mx-auto">
            Product Manager sharing practical insights on building better products through real-world experience.
          </p>
          <p className="text-lg text-gray-500 mb-8 italic">
            Chào bạn, mình là Giang Hà
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://giangha.substack.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-all duration-200 font-semibold text-lg shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Read the Newsletter
              <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="#topics"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-900 border-2 border-gray-200 rounded-xl hover:border-gray-300 transition-all duration-200 font-semibold text-lg"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl sm:text-5xl font-bold text-white mb-2">3+</div>
              <div className="text-gray-400">Years Publishing</div>
            </div>
            <div className="text-center">
              <div className="text-4xl sm:text-5xl font-bold text-white mb-2">Weekly</div>
              <div className="text-gray-400">New Articles</div>
            </div>
            <div className="text-center">
              <div className="text-4xl sm:text-5xl font-bold text-white mb-2">PM</div>
              <div className="text-gray-400">Focus Area</div>
            </div>
            <div className="text-center">
              <div className="text-4xl sm:text-5xl font-bold text-white mb-2">Growth</div>
              <div className="text-gray-400">Mission</div>
            </div>
          </div>
        </div>
      </section>

      {/* Topics Section */}
      <section id="topics" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              What You&apos;ll Learn
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Practical product management insights drawn from real-world experience
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {topics.map((topic, index) => (
              <div
                key={index}
                className="group p-8 bg-gray-50 rounded-2xl hover:bg-white border border-gray-100 hover:border-gray-200 hover:shadow-xl transition-all duration-300"
              >
                <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  {topic.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {topic.title}
                </h3>
                <p className="text-gray-600">
                  {topic.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section id="philosophy" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <span className="inline-block px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium">
              The Growth Sprint Philosophy
            </span>
          </div>
          <blockquote className="text-2xl sm:text-3xl font-medium text-gray-900 mb-6 leading-relaxed">
            &ldquo;Learn by doing, grow by sharing.&rdquo;
          </blockquote>
          <p className="text-xl text-gray-500 mb-4 italic">
            Mỗi bài viết là một bước tiến nhỏ từ hành trình học hỏi và làm sản phẩm thực tế.
          </p>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mt-8">
            Each article is a small step forward from the journey of learning by doing real products.
            Giang&apos;s Growth Sprint accompanies readers through practical product management lessons,
            turning everyday work into shareable insights.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Grow Together?
          </h2>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Join the Growth Sprint community and get weekly insights on product management, design, and growth.
          </p>
          <a
            href="https://giangha.substack.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-xl hover:from-indigo-600 hover:to-purple-600 transition-all duration-200 font-semibold text-lg shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            Subscribe to the Newsletter
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-white border-t border-gray-100">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-gray-900 font-semibold">
              giangha.net
            </div>
            <div className="flex items-center gap-6 text-gray-600">
              <a
                href="https://giangha.substack.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gray-900 transition-colors"
              >
                Substack
              </a>
              <span className="text-gray-300">|</span>
              <span>Connect with Giang Ha</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}