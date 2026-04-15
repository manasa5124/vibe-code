import { Mail, Phone, MapPin, Send } from 'lucide-react'

const contactInfo = [
  {
    icon: <Phone size={20} />,
    label: 'Phone',
    value: '+91 8095177931',
    href: 'tel:+918095177931',
    color: 'text-accent-400',
    bg: 'bg-accent-400/10',
  },
  {
    icon: <Mail size={20} />,
    label: 'Email',
    value: 'manasasrinivas5124@gmail.com',
    href: 'mailto:manasasrinivas5124@gmail.com',
    color: 'text-primary-400',
    bg: 'bg-primary-400/10',
  },
  {
    icon: <MapPin size={20} />,
    label: 'Location',
    value: 'Bangalore, Karnataka',
    href: null,
    color: 'text-purple-400',
    bg: 'bg-purple-400/10',
  },
]

export default function Contact() {
  return (
    <section id="contact" className="section-padding">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto">
            Have a project in mind or just want to say hi? Feel free to reach out!
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full mt-4" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-white mb-2">
              Let's connect
            </h3>
            <p className="text-slate-400 leading-relaxed">
              I'm currently looking for new opportunities and my inbox is always open. 
              Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>

            <div className="space-y-4 mt-8">
              {contactInfo.map((info, i) => (
                <div key={i} className="glass rounded-2xl p-4 flex items-center gap-4 hover:bg-white/[0.07] transition-all duration-300 group">
                  <div className={`w-12 h-12 rounded-xl ${info.bg} flex items-center justify-center ${info.color} group-hover:scale-110 transition-transform duration-300`}>
                    {info.icon}
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wider">{info.label}</p>
                    {info.href ? (
                      <a href={info.href} className="text-slate-200 text-sm font-medium hover:text-white transition-colors">
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-slate-200 text-sm font-medium">{info.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass rounded-3xl p-6 sm:p-8">
            <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-600 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/50 transition-all text-sm"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-600 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/50 transition-all text-sm"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows="4"
                  placeholder="Your message here..."
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-600 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/50 transition-all resize-none text-sm"
                />
              </div>
              <button
                type="submit"
                className="w-full px-6 py-3.5 rounded-xl bg-gradient-to-r from-primary-600 to-primary-500 text-white font-semibold shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40 hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Send size={16} />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
