export default function About() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-r from-ruby-dark to-ruby text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold">About Us</h1>
          <p className="mt-3 text-white/80 max-w-2xl">
            Discover the story, vision, and mission behind Ruby&apos;s Corporate Event Organizer.
          </p>
        </div>
      </section>

      {/* Company Profile */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-2xl font-bold text-dark mb-4">Company Profile</h2>
              <p className="text-gray leading-relaxed mb-4">
                Ruby&apos;s Corporate Event Organizer is a professional event management firm based in 
                Addis Ababa, Ethiopia, specializing in corporate events, international conferences, 
                exhibitions, and strategic business platforms.
              </p>
              <p className="text-gray leading-relaxed mb-4">
                With a combined team experience of over 15 years spanning hospitality, international 
                organizations, and event management, we bring deep expertise in logistics, 
                stakeholder coordination, and seamless event delivery.
              </p>
              <p className="text-gray leading-relaxed">
                Our work history includes direct engagements with the United Nations Economic 
                Commission for Africa (UN-ECA), the African Union, the US Embassy, CDC Ethiopia, 
                and numerous international development agencies. We take pride in delivering 
                events that exceed expectations.
              </p>
            </div>
            <div className="space-y-6">
              <div className="bg-light rounded-xl p-6">
                <h3 className="text-ruby font-semibold text-lg mb-2">Our Vision</h3>
                <p className="text-gray text-sm leading-relaxed">
                  To become Ethiopia&apos;s most trusted and innovative corporate event management 
                  partner, recognized for delivering world-class experiences that connect people, 
                  ideas, and opportunities on a global stage.
                </p>
              </div>
              <div className="bg-light rounded-xl p-6">
                <h3 className="text-ruby font-semibold text-lg mb-2">Our Mission</h3>
                <p className="text-gray text-sm leading-relaxed">
                  To deliver strategic, culturally resonant, and professionally executed corporate 
                  events that empower organizations to achieve their engagement, branding, and 
                  communication goals — setting new standards of excellence in Ethiopia&apos;s 
                  event industry.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-16 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-dark mb-8">Leadership</h2>
          <div className="bg-white rounded-xl p-8 shadow-sm max-w-2xl">
            <h3 className="text-xl font-semibold text-dark">Yalemtesfa Bahru Merawi</h3>
            <p className="text-ruby text-sm font-medium mt-1">Founder &amp; Managing Director</p>
            <p className="text-gray text-sm leading-relaxed mt-4">
              Yalemtesfa holds an MBA in Accounting &amp; Finance and brings a unique blend of 
              corporate finance and event management expertise. Under her leadership, Ruby&apos;s 
              has grown into a trusted name in Ethiopia&apos;s corporate event landscape, 
              partnering with international organizations and delivering high-profile events.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-dark mb-8 text-center">Our Core Values</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { title: 'Excellence', desc: 'We pursue the highest standards in every event we deliver.' },
              { title: 'Integrity', desc: 'Transparent, honest partnerships with clients and vendors.' },
              { title: 'Innovation', desc: 'Creative solutions tailored to each client\'s unique needs.' },
              { title: 'Collaboration', desc: 'We work closely with stakeholders for seamless execution.' },
            ].map((v) => (
              <div key={v.title} className="text-center p-6">
                <div className="w-12 h-12 bg-ruby/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-ruby font-bold text-lg">{v.title[0]}</span>
                </div>
                <h3 className="font-semibold text-dark mb-2">{v.title}</h3>
                <p className="text-gray text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
