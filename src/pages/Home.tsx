import { Link } from 'react-router-dom'

const highlights = [
  { stat: '15+', label: 'Years of Experience' },
  { stat: '500+', label: 'Events Delivered' },
  { stat: '50+', label: 'International Clients' },
  { stat: '3', label: 'Core Experts' },
]

const services = [
  {
    title: 'Corporate Event Management',
    desc: 'Full-cycle planning, coordination, and execution of corporate events from concept to completion.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    title: 'International Conferences',
    desc: 'Logistics management, delegate coordination, and on-site execution for global conferences.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'Exhibitions & Trade Shows',
    desc: 'End-to-end exhibition management including booth design, vendor coordination, and visitor engagement.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
      </svg>
    ),
  },
]

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-ruby-dark via-ruby-mid to-ruby text-white">
        <div className="absolute inset-0 bg-[url('/branding.png')] bg-center bg-no-repeat opacity-5 bg-contain" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-36">
          <div className="max-w-3xl">
            <p className="text-ruby/60 font-medium text-sm uppercase tracking-widest mb-4">
              Addis Ababa, Ethiopia
            </p>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
              Ruby&apos;s Corporate<br />Event Organizer
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-8 leading-relaxed max-w-2xl">
              Strategic Events, Professional Execution, Global Standards.
              We specialize in transforming corporate visions into impactful,
              world-class events across Ethiopia and beyond.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/services"
                className="bg-white text-ruby-dark font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors"
              >
                Our Services
              </Link>
              <Link
                to="/contact"
                className="border-2 border-white text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/10 transition-colors"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {highlights.map((h) => (
              <div key={h.label}>
                <div className="text-3xl md:text-4xl font-extrabold text-ruby">{h.stat}</div>
                <div className="text-sm text-gray mt-1">{h.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="bg-light py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-dark">What We Do</h2>
            <p className="text-gray mt-3 max-w-2xl mx-auto">
              From intimate corporate gatherings to large-scale international conferences,
              we deliver excellence at every level.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((s) => (
              <div key={s.title} className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow">
                <div className="text-ruby mb-4">{s.icon}</div>
                <h3 className="text-lg font-semibold text-dark mb-2">{s.title}</h3>
                <p className="text-gray text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/services" className="text-ruby font-semibold hover:underline">
              View All Services &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Event Gallery */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-dark">Our Events</h2>
            <p className="text-gray mt-3 max-w-2xl mx-auto">
              A glimpse into the world-class events we've delivered for our clients.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <div key={n} className="relative group overflow-hidden rounded-xl aspect-square">
                <img
                  src={`/events/event-${n}.jpeg`}
                  alt={`Event ${n}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-ruby-dark/0 group-hover:bg-ruby-dark/30 transition-colors duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ruby-dark text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Plan Your Next Event?</h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            Let our team of experts bring your corporate vision to life.
            We handle the details — you enjoy the results.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-white text-ruby-dark font-semibold px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors"
          >
            Contact Us Today
          </Link>
        </div>
      </section>
    </>
  )
}
