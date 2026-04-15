import { ExternalLink, Vote, TrafficCone } from 'lucide-react'

const projects = [
  {
    title: 'Online Election Voting System',
    subtitle: 'Using Blockchain Technology',
    description:
      'A secure and transparent digital voting platform built on blockchain technology, ensuring tamper-proof elections with decentralized verification and real-time result tracking.',
    tags: ['Blockchain', 'Security', 'Web App', 'Decentralized'],
    icon: <Vote size={24} />,
    gradient: 'from-primary-600 to-primary-400',
    shadowColor: 'shadow-primary-500/20',
  },
  {
    title: 'Traffic Mistifier System',
    subtitle: 'Comedkares Innovation & Design Thinking',
    description:
      'An innovative traffic management system developed as part of the Comedkares Innovation and Design Thinking program, aimed at reducing congestion and improving urban traffic flow.',
    tags: ['Innovation', 'IoT', 'Design Thinking', 'Smart City'],
    icon: <TrafficCone size={24} />,
    gradient: 'from-accent-500 to-accent-400',
    shadowColor: 'shadow-accent-500/20',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="section-padding">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            My <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto">
            Innovative solutions I've built and contributed to
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full mt-4" />
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <div
              key={i}
              className={`glass rounded-3xl p-6 sm:p-8 hover:bg-white/[0.07] transition-all duration-500 group hover:scale-[1.02] ${project.shadowColor} hover:shadow-xl`}
            >
              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${project.gradient} flex items-center justify-center text-white mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}
              >
                {project.icon}
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-white mb-1">
                {project.title}
              </h3>
              <p className="text-sm text-primary-400 font-medium mb-4">
                {project.subtitle}
              </p>
              <p className="text-slate-400 leading-relaxed mb-6 text-sm">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-white/5 text-xs font-medium text-slate-300 border border-white/5"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Link */}
              <div className="flex items-center gap-2 text-primary-400 text-sm font-medium group-hover:text-primary-300 transition-colors">
                <span>View Details</span>
                <ExternalLink size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
