const experiences = [
  {
    org: 'United Nations Economic Commission for Africa (UN-ECA)',
    role: 'Conference Management Support',
    period: 'Multiple Engagements',
    description:
      'Provided comprehensive conference management support for UN-ECA events, including the Conference of African Ministers of Finance, Planning and Economic Development. Managed delegate logistics, protocol services, venue coordination, and on-site event supervision for high-level international summits.',
    highlights: [
      'High-level diplomatic protocol management',
      'Multi-language conference coordination',
      'Delegate registration & logistics for 500+ attendees',
      'Liaison with African Union & international dignitaries',
    ],
  },
  {
    org: 'Shebelle Ethiopia Conference Service',
    role: 'Senior Event Coordinator',
    period: 'Ongoing Partnership',
    description:
      'Long-standing partnership delivering events for international development clients including CDC Ethiopia and I-TECH. Managed conferences, training workshops, and stakeholder engagement events with a focus on health sector development programs.',
    highlights: [
      'CDC Ethiopia program events',
      'I-TECH training & conference support',
      'Health sector stakeholder coordination',
      'Multi-venue event logistics management',
    ],
  },
  {
    org: 'Freelance & Independent Projects',
    role: 'Event Management Consultant',
    period: 'Various Engagements',
    description:
      'Delivered diverse event management projects independently, including corporate events for E-Within, advertising campaigns with Ethel Advertising, and conference management for MBH Conference Services. These engagements span multiple industries and event types.',
    highlights: [
      'E-Within corporate events',
      'Ethel Advertising campaign events',
      'MBH Conference Services partnerships',
      'Cross-industry event expertise',
    ],
  },
]

export default function Experience() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-r from-ruby-dark to-ruby text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold">Professional Experience</h1>
          <p className="mt-3 text-white/80 max-w-2xl">
            A proven track record of excellence with leading international organizations and corporate clients.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {experiences.map((exp) => (
              <div key={exp.org} className="relative pl-8 border-l-2 border-ruby/20">
                <div className="absolute -left-2.5 top-0 w-5 h-5 rounded-full bg-ruby border-4 border-white" />
                <div className="bg-light rounded-xl p-8">
                  <span className="text-xs font-medium text-ruby bg-ruby/10 px-3 py-1 rounded-full">
                    {exp.period}
                  </span>
                  <h3 className="text-xl font-semibold text-dark mt-3">{exp.org}</h3>
                  <p className="text-ruby-mid text-sm font-medium mt-1">{exp.role}</p>
                  <p className="text-gray text-sm leading-relaxed mt-4">{exp.description}</p>
                  <div className="mt-4">
                    <h4 className="text-sm font-semibold text-dark mb-2">Key Highlights</h4>
                    <ul className="grid sm:grid-cols-2 gap-2">
                      {exp.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2 text-sm text-gray">
                          <svg className="w-4 h-4 text-ruby shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Photos */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-dark mb-8 text-center">Events in Action</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[3, 5, 7, 1].map((n) => (
              <div key={n} className="overflow-hidden rounded-xl aspect-video">
                <img
                  src={`/events/event-${n}.jpeg`}
                  alt={`Event ${n}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Partners */}
      <section className="py-16 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-dark mb-8">Trusted By</h2>
          <div className="flex flex-wrap justify-center gap-8 text-sm font-medium text-gray">
            {['UN-ECA', 'African Union', 'CDC Ethiopia', 'US Embassy', 'I-TECH', 'E-Within'].map((name) => (
              <div
                key={name}
                className="bg-white px-6 py-3 rounded-lg shadow-sm border border-gray-100"
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
