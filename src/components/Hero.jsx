import { motion } from 'framer-motion'
import { ArrowDown, Download } from 'lucide-react'
import { profile, stats } from '../data/portfolio'
import { useTypingText } from '../hooks/useTypingText'
import SocialLinks from './SocialLinks'

function Hero() {
  const typingText = useTypingText(['React Developer', 'MERN Stack Developer', 'Frontend Problem Solver'])
  const resumeUrl = `${import.meta.env.BASE_URL}resume.pdf`

  return (
    <section id="home" className="relative overflow-hidden pt-28 sm:pt-32">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(20,184,166,0.14),transparent_30%),radial-gradient(circle_at_80%_0%,rgba(59,130,246,0.12),transparent_28%)] dark:bg-[radial-gradient(circle_at_20%_20%,rgba(20,184,166,0.18),transparent_30%),radial-gradient(circle_at_80%_0%,rgba(59,130,246,0.16),transparent_28%)]" />
      <div className="section-shell grid min-h-[calc(100vh-112px)] items-center gap-12 py-12 lg:grid-cols-[1.08fr_0.92fr]">
        <motion.div initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <p className="inline-flex rounded-full border border-teal-200 bg-teal-50 px-4 py-2 text-sm font-semibold text-teal-800 dark:border-teal-500/30 dark:bg-teal-500/10 dark:text-teal-200">
            Available for placement and interview opportunities
          </p>
          <h1 className="mt-7 max-w-4xl text-5xl font-black tracking-normal text-slate-950 dark:text-white sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-5 text-xl font-semibold text-slate-700 dark:text-slate-200 sm:text-2xl">
            <span className="typing-caret text-teal-700 dark:text-teal-300">{typingText}</span>
          </p>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
            I build responsive React interfaces and MERN stack applications with secure authentication, clean user
            flows, and practical full-stack features.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-teal-700 dark:bg-white dark:text-slate-950 dark:hover:bg-teal-200"
              href="#projects"
            >
              View Projects <ArrowDown size={18} />
            </a>
            <a
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:border-teal-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-teal-400"
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Download Resume <Download size={18} />
            </a>
          </div>
          <SocialLinks className="mt-8" variant="hero" />
        </motion.div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.55 }}
        >
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-2xl shadow-slate-200/70 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/30">
            <div className="rounded-3xl bg-slate-950 p-6 text-white">
              <div className="flex items-center gap-2">
                <span className="size-3 rounded-full bg-red-400" />
                <span className="size-3 rounded-full bg-amber-300" />
                <span className="size-3 rounded-full bg-emerald-400" />
              </div>
              <pre className="mt-6 overflow-hidden text-sm leading-7 text-slate-200">
                <code>{`const developer = {
  name: 'Sabab Hussain',
  stack: ['React', 'Node', 'MongoDB'],
  focus: 'Clean placement-ready apps',
  training: 'GrasTech MERN'
}`}</code>
              </pre>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {stats.map((item) => (
                <div key={item.label} className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
                  <p className="text-xl font-bold text-slate-950 dark:text-white">{item.value}</p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
