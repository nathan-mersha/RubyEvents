const team = [
  {
    name: 'Yalemtesfa Bahru Merawi',
    title: 'Founder & Managing Director',
    photo: '/headshots/yalemtesfa_bahru_merawi.jpeg',
    bio: 'Yalemtesfa holds an MBA in Accounting & Finance and brings a unique blend of corporate finance expertise and event management leadership. As the founder of Ruby\'s, she has built the company into a trusted partner for high-profile corporate events and international conferences in Ethiopia.',
    skills: ['Strategic Planning', 'Financial Management', 'Client Relations', 'Event Strategy'],
  },
  {
    name: 'Daniel Beyene',
    title: 'Senior Hospitality Consultant',
    photo: '/headshots/daniel_beyene.jpeg',
    bio: 'With over 25 years of experience in the hospitality industry, Daniel brings world-class standards to every engagement. His career includes senior positions at Sheraton Addis and he holds a DALF certification in French, enabling seamless communication with francophone clients and organizations.',
    skills: ['Hospitality Management', 'VIP Protocol', 'French (DALF)', 'Venue Operations'],
  },
  {
    name: 'Edom Woldegiorgis',
    title: 'Event Management Director',
    photo: null,
    bio: 'Edom leads the operational execution of events at Ruby\'s, bringing hands-on expertise in logistics coordination, vendor management, and event production. Her attention to detail and creative approach ensure every event runs flawlessly.',
    skills: ['Event Logistics', 'Vendor Management', 'Event Production', 'Team Coordination'],
  },
]

export default function Team() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-r from-ruby-dark to-ruby text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold">Our Team</h1>
          <p className="mt-3 text-white/80 max-w-2xl">
            A dedicated team of professionals with deep expertise in event management,
            hospitality, and corporate services.
          </p>
        </div>
      </section>

      {/* Team Cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member) => (
              <div key={member.name} className="bg-light rounded-xl p-8 text-center hover:shadow-md transition-shadow">
                {member.photo ? (
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="w-28 h-28 rounded-full object-cover mx-auto mb-4 border-4 border-ruby/20"
                  />
                ) : (
                  <div className="w-28 h-28 bg-ruby/10 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-ruby/20">
                    <span className="text-ruby text-3xl font-bold">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                )}
                <h3 className="text-xl font-semibold text-dark">{member.name}</h3>
                <p className="text-ruby text-sm font-medium mt-1">{member.title}</p>
                <p className="text-gray text-sm leading-relaxed mt-4">{member.bio}</p>
                <div className="flex flex-wrap justify-center gap-2 mt-4">
                  {member.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs bg-ruby/10 text-ruby-dark px-3 py-1 rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
