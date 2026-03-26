import { Link } from 'react-router-dom'

const highlights = [
  { stat: '3+', label: 'Years of Experience' },
  { stat: '4', label: 'Projects Delivered' },
  { stat: '2', label: 'International Clients' },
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
      {/* Hero — Cinematic full-bleed with centered overlay card */}
      <section className="relative h-screen overflow-hidden">

        {/* Full-bleed background photo */}
        <img
          src="/events/event-3.jpeg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Deep vignette */}
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

        {/* Top bar */}
        <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-8 md:px-16 py-6 z-10">
          <img src="/branding.png" alt="Ruby's" className="h-10 w-auto" />
          <div className="hidden md:flex items-center gap-6 text-white/60 text-sm">
            {['About', 'Services', 'Experience', 'Team'].map((item) => (
              <Link
                key={item}
                to={`/${item.toLowerCase()}`}
                className="hover:text-white transition-colors"
              >
                {item}
              </Link>
            ))}
            <Link
              to="/contact"
              className="ml-4 border border-white/30 text-white px-4 py-1.5 text-xs uppercase tracking-widest hover:bg-white hover:text-dark transition-colors"
            >
              Contact
            </Link>
          </div>
        </div>

        {/* Centered content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 z-10">
          <p className="text-ruby text-xs font-semibold uppercase tracking-[0.3em] mb-6">
            Addis Ababa, Ethiopia
          </p>
          <h1 className="text-5xl md:text-8xl font-black text-white leading-none tracking-tight mb-6 max-w-4xl">
            Ruby&apos;s Corporate<br />Event Organizer
          </h1>
          <p className="text-white/55 text-base md:text-lg max-w-lg mb-10 leading-relaxed">
            Strategic events. Professional execution.<br />Global standards.
          </p>
          <div className="flex gap-3">
            <Link
              to="/services"
              className="bg-ruby text-white text-sm font-semibold uppercase tracking-widest px-8 py-3.5 hover:bg-ruby-dark transition-colors"
            >
              Our Services
            </Link>
            <Link
              to="/contact"
              className="bg-white/10 backdrop-blur-sm border border-white/30 text-white text-sm font-semibold uppercase tracking-widest px-8 py-3.5 hover:bg-white/20 transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </div>

        {/* Bottom stats strip */}
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <div className="grid grid-cols-4 divide-x divide-white/10 bg-black/40 backdrop-blur-md border-t border-white/10">
            {highlights.map((h) => (
              <div key={h.label} className="py-5 text-center">
                <div className="text-2xl font-extrabold text-white">{h.stat}</div>
                <div className="text-white/40 text-xs uppercase tracking-wider mt-0.5">{h.label}</div>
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
