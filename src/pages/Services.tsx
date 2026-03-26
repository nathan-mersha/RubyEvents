const services = [
  {
    title: 'Corporate Event Management',
    desc: 'Full-cycle planning, coordination, and execution of corporate events — from board meetings and product launches to annual galas and award ceremonies. We manage every detail so your brand shines.',
    features: ['Event concept & design', 'Venue sourcing & management', 'Vendor coordination', 'On-site execution & supervision'],
  },
  {
    title: 'International Conferences',
    desc: 'Expert logistics management, delegate coordination, and on-site execution for international conferences and summits. Proven track record with organizations like UN-ECA and the African Union.',
    features: ['Delegate registration & management', 'Interpretation & translation services', 'Protocol & VIP management', 'Technical production support'],
  },
  {
    title: 'Exhibitions & Trade Shows',
    desc: 'End-to-end exhibition management including floor planning, booth design, vendor coordination, and visitor engagement strategies that deliver measurable ROI.',
    features: ['Exhibition design & layout', 'Exhibitor coordination', 'Visitor engagement programs', 'Post-event analytics'],
  },
  {
    title: 'B2B & Investment Platforms',
    desc: 'Strategic business matchmaking events, investment forums, and networking platforms designed to connect investors, enterprises, and development partners.',
    features: ['B2B matchmaking sessions', 'Investment forum coordination', 'Networking event design', 'Partnership facilitation'],
  },
  {
    title: 'Event Marketing & Communication',
    desc: 'Comprehensive event marketing strategies including branding, digital campaigns, media relations, and content production to maximize your event\'s reach and impact.',
    features: ['Event branding & identity', 'Digital marketing campaigns', 'Media & PR coordination', 'Content creation & documentation'],
  },
  {
    title: 'Training & Advisory Services',
    desc: 'Professional training programs and advisory services for organizations looking to build internal event management capabilities and hospitality excellence.',
    features: ['Event management training', 'Hospitality consulting', 'Process optimization', 'Capacity building workshops'],
  },
]

export default function Services() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-r from-ruby-dark to-ruby text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold">Our Services</h1>
          <p className="mt-3 text-white/80 max-w-2xl">
            Comprehensive event management solutions tailored to your organization&apos;s needs.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((s, i) => (
              <div key={s.title} className="border border-gray-200 rounded-xl p-8 hover:border-ruby/30 hover:shadow-md transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <span className="bg-ruby text-white text-sm font-bold w-8 h-8 rounded-full flex items-center justify-center">
                    {i + 1}
                  </span>
                  <h3 className="text-xl font-semibold text-dark">{s.title}</h3>
                </div>
                <p className="text-gray text-sm leading-relaxed mb-4">{s.desc}</p>
                <ul className="space-y-2">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-dark">
                      <svg className="w-4 h-4 text-ruby shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
