import { motion } from 'framer-motion'
import { skills } from '../data/portfolio'
import SectionHeader from './SectionHeader'

function Skills() {
  return (
    <section id="skills" className="border-y border-slate-200 bg-white py-20 dark:border-slate-800 dark:bg-slate-900/50">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Skills"
          title="Tools I use to build full-stack projects"
          description="A focused stack for modern React frontends, Node APIs, authentication, database work, and responsive product interfaces."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill, index) => {
            const Icon = skill.icon
            return (
              <motion.div
                key={skill.name}
                className="group rounded-2xl border border-slate-200 bg-slate-50 p-5 transition hover:-translate-y-1 hover:border-teal-400 hover:bg-white dark:border-slate-800 dark:bg-slate-950 dark:hover:border-teal-400 dark:hover:bg-slate-900"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.035, duration: 0.35 }}
              >
                <div className="flex items-center gap-4">
                  <span className="grid size-11 place-items-center rounded-xl bg-white text-teal-700 shadow-sm dark:bg-slate-900 dark:text-teal-300">
                    <Icon size={21} />
                  </span>
                  <span>
                    <span className="block font-bold text-slate-950 dark:text-white">{skill.name}</span>
                    <span className="text-sm text-slate-500 dark:text-slate-400">{skill.group}</span>
                  </span>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Skills
