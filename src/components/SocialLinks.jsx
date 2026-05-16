import { motion } from 'framer-motion'
import { BriefcaseBusiness as Linkedin, GitBranch as Github } from 'lucide-react'
import { socialLinks } from '../data/portfolio'

const iconMap = {
  GitHub: Github,
  LinkedIn: Linkedin,
}

const variants = {
  hero: 'rounded-full border border-slate-200 bg-white/90 px-4 py-3 text-slate-800 shadow-sm hover:border-teal-400 hover:text-teal-700 hover:shadow-lg hover:shadow-teal-900/10 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:border-teal-400 dark:hover:text-teal-300',
  contact:
    'rounded-2xl border border-slate-200 bg-white px-4 py-4 text-slate-800 shadow-sm hover:border-teal-400 hover:text-teal-700 hover:shadow-xl hover:shadow-teal-900/10 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-teal-400 dark:hover:text-teal-300',
  footer:
    'rounded-full border border-white/10 bg-white/5 px-4 py-3 text-slate-200 hover:border-teal-300 hover:bg-teal-300/10 hover:text-teal-200',
}

function SocialLinks({ variant = 'hero', showLabels = true, className = '' }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {socialLinks.map((link, index) => {
        const Icon = iconMap[link.label]

        return (
          <motion.a
            key={link.label}
            className={`inline-flex items-center justify-center gap-2 text-sm font-semibold transition duration-300 ${variants[variant]}`}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            whileHover={{ y: -4, scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            transition={{ delay: index * 0.08, duration: 0.28 }}
          >
            <span className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-teal-500 to-sky-500 text-white shadow-md shadow-teal-700/20">
              <Icon size={18} />
            </span>
            {showLabels ? <span>{link.label}</span> : null}
          </motion.a>
        )
      })}
    </div>
  )
}

export default SocialLinks
