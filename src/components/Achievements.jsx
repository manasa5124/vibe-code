import { Trophy, Award, Lightbulb, Users } from 'lucide-react'

const achievements = [
  {
    icon: <Trophy size={20} />,
    title: 'Smart India Hackathon (SIH) 2024',
    description: 'Selected for Phase 1 of SIH 2024 internally, competing among top teams.',
    color: 'text-yellow-400',
    bg: 'bg-yellow-400/10',
  },
  {
    icon: <Lightbulb size={20} />,
    title: 'SHE Innovates — VTU VRIF',
    description: "Currently selected in Phase 1 of SHE Innovates program organized by VTU's VRIF.",
    color: 'text-accent-400',
    bg: 'bg-accent-400/10',
  },
  {
    icon: <Award size={20} />,
    title: 'Microsoft & IBM Ideathons',
    description: 'Participated in Ideathons organized by Microsoft and IBM, exploring innovative solutions.',
    color: 'text-primary-400',
    bg: 'bg-primary-400/10',
  },
  {
    icon: <Users size={20} />,
    title: 'Class Representative & Volunteer',
    description: 'Demonstrated leadership, communication, and teamwork skills coordinating between students and faculty.',
    color: 'text-purple-400',
    bg: 'bg-purple-400/10',
  },
]

const certifications = [
  {
    title: 'Vtricks Technologies',
    detail: 'Java, SQL, Power BI, and Unstructured Database Design & Management',
  },
  {
    title: 'Comedkares Innovation Hub',
    detail: '6-month course in Innovation & Design Thinking',
  },
  {
    title: 'IBM Certification',
    detail: 'Enterprise Design Thinking Practitioner',
  },
]

export default function Achievements() {
  return (
    <section id="achievements" className="section-padding">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Achievements & <span className="gradient-text">Certifications</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Achievements */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
              <Trophy size={20} className="text-yellow-400" />
              Key Achievements
            </h3>
            <div className="space-y-4">
              {achievements.map((item, i) => (
                <div
                  key={i}
                  className="glass rounded-2xl p-5 hover:bg-white/[0.07] transition-all duration-300 flex items-start gap-4 group"
                >
                  <div className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center flex-shrink-0 ${item.color} group-hover:scale-110 transition-transform duration-300`}>
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm">
                      {item.title}
                    </h4>
                    <p className="text-slate-400 text-sm mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
              <Award size={20} className="text-primary-400" />
              Certifications
            </h3>
            <div className="space-y-4">
              {certifications.map((cert, i) => (
                <div
                  key={i}
                  className="glass rounded-2xl p-5 hover:bg-white/[0.07] transition-all duration-300 group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center flex-shrink-0 text-white font-bold text-sm shadow-lg group-hover:scale-110 transition-transform duration-300">
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="font-semibold text-white text-sm">
                        {cert.title}
                      </h4>
                      <p className="text-slate-400 text-sm mt-1 leading-relaxed">
                        {cert.detail}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Strengths */}
            <div className="mt-8 glass rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Areas of Strength</h3>
              <div className="space-y-3">
                {[
                  'Positive attitude with strong willingness to learn',
                  'Strong leadership qualities and good time manager',
                  'Ability to work individually as well as in a team',
                ].map((s, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex-shrink-0" />
                    <p className="text-slate-300 text-sm">{s}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
