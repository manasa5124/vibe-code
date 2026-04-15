const skillCategories = [
  {
    title: 'Programming Languages',
    icon: '💻',
    skills: [
      { name: 'C', level: 80 },
      { name: 'C++', level: 75 },
      { name: 'Java', level: 85 },
      { name: 'Python', level: 60 },
    ],
    gradient: 'from-primary-500 to-primary-600',
  },
  {
    title: 'Web Technologies',
    icon: '🌐',
    skills: [
      { name: 'HTML', level: 90 },
      { name: 'CSS', level: 85 },
      { name: 'JavaScript', level: 70 },
      { name: 'React.js', level: 65 },
    ],
    gradient: 'from-accent-500 to-accent-600',
  },
  {
    title: 'Tools & Concepts',
    icon: '🛠️',
    skills: [
      { name: 'Power BI', level: 75 },
      { name: 'SQL', level: 70 },
      { name: 'DSA', level: 72 },
      { name: 'Frontend Dev', level: 80 },
    ],
    gradient: 'from-purple-500 to-purple-600',
  },
]

export default function Skills() {
  return (
    <section id="skills" className="section-padding">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Skills & <span className="gradient-text">Learning</span>
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto">
            Technologies and tools I've been working with
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full mt-4" />
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, catIdx) => (
            <div
              key={catIdx}
              className="glass rounded-2xl p-6 hover:bg-white/[0.07] transition-all duration-300 group"
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">{category.icon}</span>
                <h3 className="font-semibold text-white">{category.title}</h3>
              </div>

              {/* Skills with bars */}
              <div className="space-y-4">
                {category.skills.map((skill, skillIdx) => (
                  <div key={skillIdx}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm text-slate-300 font-medium">
                        {skill.name}
                      </span>
                      <span className="text-xs text-slate-500">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${category.gradient} transition-all duration-700 ease-out group-hover:shadow-sm`}
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional tech badges */}
        <div className="mt-10 text-center">
          <p className="text-sm text-slate-500 mb-4">Also exploring</p>
          <div className="flex flex-wrap justify-center gap-3">
            {['ADA', 'Blockchain', 'Design Thinking', 'Tailwind CSS', 'Git'].map(
              (tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 rounded-full glass text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-all cursor-default"
                >
                  {tech}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
