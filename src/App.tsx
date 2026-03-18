import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AnimatedBackground } from './components/AnimatedBackground';
import { resumeData } from './data/resume';
import { 
  ChevronDown, Download, ExternalLink, Mail, MapPin, Phone, 
  Github, Linkedin, Trophy, Briefcase, GraduationCap, Award, 
  Code, Database, Terminal, Menu, X
} from 'lucide-react';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return (
      <div className="fixed inset-0 bg-slate-950 flex flex-col items-center justify-center z-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-6xl font-bold text-white tracking-tighter mb-8"
        >
          PSN
        </motion.div>
        <div className="w-64 h-1 bg-slate-800 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="h-full bg-indigo-500"
          />
        </div>
      </div>
    );
  }

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen text-slate-200 font-sans selection:bg-indigo-500/30">
      <AnimatedBackground />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-slate-950/50 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="font-bold text-xl tracking-tighter text-white">PSN</div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <button onClick={() => scrollTo('experience')} className="hover:text-indigo-400 transition-colors">Experience</button>
            <button onClick={() => scrollTo('achievements')} className="hover:text-indigo-400 transition-colors">Achievements</button>
            <button onClick={() => scrollTo('projects')} className="hover:text-indigo-400 transition-colors">Projects</button>
            <button onClick={() => scrollTo('skills')} className="hover:text-indigo-400 transition-colors">Skills</button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-30 bg-slate-950 pt-20 px-6 flex flex-col gap-6 text-lg font-medium md:hidden"
          >
            <button onClick={() => scrollTo('experience')} className="text-left py-4 border-b border-white/10">Experience</button>
            <button onClick={() => scrollTo('achievements')} className="text-left py-4 border-b border-white/10">Achievements</button>
            <button onClick={() => scrollTo('projects')} className="text-left py-4 border-b border-white/10">Projects</button>
            <button onClick={() => scrollTo('skills')} className="text-left py-4 border-b border-white/10">Skills</button>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="pt-24 pb-24 px-6 max-w-7xl mx-auto space-y-32">
        
        {/* Hero Section */}
        <section className="min-h-[80vh] flex flex-col justify-center items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-6">
              {resumeData.basics.name}
            </h1>
            <h2 className="text-2xl md:text-3xl text-indigo-400 font-medium mb-8">
              {resumeData.basics.title}
            </h2>
            <p className="text-lg md:text-xl text-slate-400 max-w-2xl mb-12 leading-relaxed">
              {resumeData.basics.summary}
            </p>

            <div className="flex flex-wrap gap-6 items-center mb-12 text-sm text-slate-400">
              <div className="flex items-center gap-2"><MapPin size={16} /> {resumeData.basics.location}</div>
              <div className="flex items-center gap-2"><Mail size={16} /> {resumeData.basics.email}</div>
              <div className="flex items-center gap-2"><Phone size={16} /> {resumeData.basics.phone}</div>
              {resumeData.basics.links.map((link, i) => {
                const Icon = link.name === 'GitHub' ? Github : Linkedin;
                return (
                  <a 
                    key={i}
                    href={link.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 hover:text-indigo-400 transition-colors cursor-pointer"
                  >
                    <Icon size={16} /> {link.name}
                  </a>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => scrollTo('experience')}
                className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full font-medium transition-all hover:shadow-[0_0_20px_rgba(79,70,229,0.4)]"
              >
                View Experience
              </button>
              <button 
                onClick={() => window.print()}
                className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-full font-medium transition-all flex items-center gap-2"
              >
                <Download size={18} /> Download Resume
              </button>
            </div>
          </motion.div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="scroll-mt-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-12"
          >
            <Briefcase className="text-indigo-500" size={32} />
            <h2 className="text-3xl md:text-4xl font-bold text-white">Experience</h2>
          </motion.div>

          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
            {resumeData.experience.map((exp, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/10 bg-slate-900 text-slate-500 group-hover:text-indigo-400 group-hover:border-indigo-500/50 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 transition-colors z-10">
                  <div className="w-2 h-2 bg-current rounded-full" />
                </div>
                
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/[0.07] transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                    <div>
                      <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                      <div className="text-indigo-400 font-medium">{exp.company}</div>
                    </div>
                    <div className="text-sm text-slate-500 text-left md:text-right">
                      <div>{exp.dates}</div>
                      <div>{exp.location}</div>
                    </div>
                  </div>
                  <ul className="space-y-3 text-slate-300 text-sm leading-relaxed">
                    {exp.bullets.map((bullet, j) => (
                      <li key={j} className="flex gap-3">
                        <span className="text-indigo-500 mt-1.5">•</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Achievements Section */}
        <section id="achievements" className="scroll-mt-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-12"
          >
            <Trophy className="text-yellow-500" size={32} />
            <h2 className="text-3xl md:text-4xl font-bold text-white">Impact & Achievements</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resumeData.achievements.map((ach, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 hover:border-yellow-500/30 transition-colors group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Trophy size={48} />
                </div>
                <div className="text-2xl font-bold text-white mb-2">{ach.item.match(/\d+%/)?.[0] || ach.item.split(' ')[0]}</div>
                <p className="text-slate-300 text-sm mb-4">{ach.item}</p>
                <div className="text-xs text-indigo-400 uppercase tracking-wider font-medium">{ach.context}</div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="scroll-mt-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-12"
          >
            <Code className="text-indigo-500" size={32} />
            <h2 className="text-3xl md:text-4xl font-bold text-white">Projects</h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {resumeData.projects.map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/[0.07] transition-colors"
              >
                <h3 className="text-2xl font-bold text-white mb-4">{project.title}</h3>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.stack.map((tech, j) => (
                    <span key={j} className="px-3 py-1 text-xs font-medium bg-indigo-500/10 text-indigo-400 rounded-full border border-indigo-500/20">
                      {tech}
                    </span>
                  ))}
                </div>
                <ul className="space-y-3 text-slate-300 text-sm leading-relaxed">
                  {project.bullets.map((bullet, j) => (
                    <li key={j} className="flex gap-3">
                      <span className="text-indigo-500 mt-1.5">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="scroll-mt-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-12"
          >
            <Terminal className="text-indigo-500" size={32} />
            <h2 className="text-3xl md:text-4xl font-bold text-white">Technical Skills</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resumeData.skills.map((skillGroup, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl bg-white/5 border border-white/10"
              >
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <Database size={18} className="text-indigo-400" />
                  {skillGroup.group}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((item, j) => (
                    <span key={j} className="px-3 py-1.5 text-sm bg-slate-900/50 text-slate-300 rounded-lg border border-white/5">
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Education & Awards */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 mb-8"
            >
              <GraduationCap className="text-indigo-500" size={28} />
              <h2 className="text-2xl md:text-3xl font-bold text-white">Education</h2>
            </motion.div>
            
            <div className="space-y-6">
              {resumeData.education.map((edu, i) => (
                <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/10">
                  <h3 className="text-xl font-bold text-white mb-1">{edu.degree}</h3>
                  <div className="text-indigo-400 font-medium mb-4">{edu.institution}</div>
                  <div className="flex justify-between text-sm text-slate-400 mb-2">
                    <span>{edu.location}</span>
                    <span>{edu.dates}</span>
                  </div>
                  <div className="text-sm text-slate-300">{edu.details}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 mb-8"
            >
              <Award className="text-yellow-500" size={28} />
              <h2 className="text-2xl md:text-3xl font-bold text-white">Awards & Certifications</h2>
            </motion.div>
            
            <div className="space-y-4">
              {resumeData.awards.map((award, i) => (
                <a 
                  key={i} 
                  href={award.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-5 rounded-xl bg-gradient-to-r from-yellow-500/10 to-transparent border border-yellow-500/20 flex items-center justify-between group hover:border-yellow-500/40 transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <Award className="text-yellow-500 shrink-0" size={24} />
                    <span className="text-slate-200 font-medium group-hover:text-yellow-400 transition-colors">{award.name}</span>
                  </div>
                  <ExternalLink size={18} className="text-yellow-600/50 group-hover:text-yellow-500 transition-colors" />
                </a>
              ))}
              {resumeData.certifications.map((cert, i) => (
                <a 
                  key={i} 
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between group hover:bg-white/10 hover:border-indigo-500/30 transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <Award className="text-indigo-400 shrink-0" size={24} />
                    <span className="text-slate-200 font-medium group-hover:text-indigo-300 transition-colors">{cert.name}</span>
                  </div>
                  <ExternalLink size={18} className="text-slate-500 group-hover:text-indigo-400 transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-slate-950/50 backdrop-blur-md py-8 text-center text-slate-500 text-sm">
        <div className="flex justify-center gap-6 mb-4">
          <a href="#" className="hover:text-white transition-colors"><Github size={20} /></a>
          <a href="#" className="hover:text-white transition-colors"><Linkedin size={20} /></a>
          <a href={`mailto:${resumeData.basics.email}`} className="hover:text-white transition-colors"><Mail size={20} /></a>
        </div>
        <p>© {new Date().getFullYear()} {resumeData.basics.name}. All rights reserved.</p>
      </footer>
    </div>
  );
}
