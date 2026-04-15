import { GraduationCap, MapPin } from 'lucide-react'

const education = [
  {
    school: 'Sambhram Institute of Technology',
    location: 'Bangalore',
    degree: 'B.E. – ISE',
    score: '9.22 CGPA (till 5th sem)',
    color: 'from-primary-500 to-primary-600',
    year: '2022 – Present',
  },
  {
    school: 'Seshadripuram Composite PU College',
    location: 'Bangalore',
    degree: 'PCMC',
    score: '91.33%',
    color: 'from-accent-500 to-accent-600',
    year: '2020 – 2022',
  },
  {
    school: "ST Ann's High School, Nelamangala",
    location: 'Bangalore',
    degree: 'KSEEB',
    score: '89.76%',
    color: 'from-purple-500 to-purple-600',
    year: '2020',
  },
]

export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full" />
        </div>

        {/* About content */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left - bio */}
          <div className="space-y-6">
            <div className="glass rounded-2xl p-6 sm:p-8">
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-primary-500/20 flex items-center justify-center">
                  <GraduationCap size={18} className="text-primary-400" />
                </span>
                Who I Am
              </h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                I'm a passionate <span className="text-primary-400 font-medium">Frontend Developer</span> and 
                B.E. student in Information Science & Engineering at Sambhram Institute of Technology, Bangalore 
                with a CGPA of <span className="text-accent-400 font-medium">9.22</span>.
              </p>
              <p className="text-slate-400 leading-relaxed">
                I love creating beautiful, responsive web experiences using modern technologies. 
                My journey spans from hackathons and ideathons with Microsoft and IBM, to developing 
                innovative systems like blockchain-based voting and traffic management solutions.
              </p>
            </div>

            {/* Quick info cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="glass rounded-xl p-4 text-center">
                <p className="text-2xl font-bold gradient-text">9.22</p>
                <p className="text-sm text-slate-400 mt-1">CGPA</p>
              </div>
              <div className="glass rounded-xl p-4 text-center">
                <p className="text-2xl font-bold gradient-text">5+</p>
                <p className="text-sm text-slate-400 mt-1">Certifications</p>
              </div>
            </div>
          </div>

          {/* Right - education timeline */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-accent-500/20 flex items-center justify-center">
                <GraduationCap size={18} className="text-accent-400" />
              </span>
              Education
            </h3>

            {education.map((edu, i) => (
              <div
                key={i}
                className="glass rounded-2xl p-5 sm:p-6 hover:bg-white/[0.07] transition-all duration-300 group"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${edu.color} flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <GraduationCap size={20} className="text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-white text-sm sm:text-base truncate">
                      {edu.school}
                    </h4>
                    <p className="text-primary-400 text-sm font-medium mt-1">
                      {edu.degree} — {edu.score}
                    </p>
                    <div className="flex items-center gap-1 mt-2 text-slate-500 text-xs">
                      <MapPin size={12} />
                      <span>{edu.location}</span>
                      <span className="mx-1">·</span>
                      <span>{edu.year}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
