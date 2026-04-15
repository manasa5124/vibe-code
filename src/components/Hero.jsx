import { ArrowDown, Sparkles, Code2 } from 'lucide-react'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center section-padding pt-28"
    >
      {/* Decorative floating shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-32 left-10 w-20 h-20 rounded-2xl border border-primary-500/20 rotate-12 animate-float" />
        <div className="absolute top-48 right-16 w-16 h-16 rounded-full border border-accent-400/20 animate-float-delayed" />
        <div className="absolute bottom-32 left-1/4 w-24 h-24 rounded-3xl border border-purple-500/15 -rotate-12 animate-float" />
        <div className="absolute bottom-48 right-1/4 w-12 h-12 rounded-xl border border-primary-400/20 rotate-45 animate-float-delayed" />
      </div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 animate-fade-in">
          <Sparkles size={16} className="text-accent-400" />
          <span className="text-sm font-medium text-slate-300">
            Available for opportunities
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6 animate-slide-up">
          <span className="text-white">Hi, I'm </span>
          <span className="gradient-text">Manasa S</span>
        </h1>

        {/* Subtitle */}
        <div className="flex items-center justify-center gap-3 mb-6 animate-slide-up" style={{ animationDelay: '0.15s' }}>
          <Code2 size={24} className="text-primary-400" />
          <p className="text-xl sm:text-2xl md:text-3xl font-semibold text-slate-200">
            Frontend Developer
          </p>
        </div>

        {/* Description */}
        <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in" style={{ animationDelay: '0.3s' }}>
          Motivated aspirant seeking a role that challenges abilities and strengthens career potential. 
          Passionate about building beautiful, responsive web experiences with modern technologies.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.45s' }}>
          <a
            href="#projects"
            className="px-8 py-4 rounded-2xl bg-gradient-to-r from-primary-600 to-primary-500 text-white font-semibold shadow-xl shadow-primary-500/25 hover:shadow-primary-500/40 hover:scale-105 transition-all duration-300 w-full sm:w-auto text-center"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="px-8 py-4 rounded-2xl glass text-white font-semibold hover:bg-white/10 transition-all duration-300 w-full sm:w-auto text-center gradient-border"
          >
            Get In Touch
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="mt-16 animate-bounce">
          <a href="#about" className="inline-flex items-center justify-center w-10 h-10 rounded-full glass text-slate-400 hover:text-white transition-colors">
            <ArrowDown size={20} />
          </a>
        </div>
      </div>
    </section>
  )
}
