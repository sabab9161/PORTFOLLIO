import { motion } from 'framer-motion'
import { BadgeCheck, Code2, MonitorSmartphone } from 'lucide-react'
import SectionHeader from './SectionHeader'

const strengths = [
  { icon: Code2, title: 'Component-first React', text: 'Reusable interfaces with clear state and data flow.' },
  { icon: MonitorSmartphone, title: 'Responsive execution', text: 'Layouts tuned for desktop, tablet, and mobile screens.' },
  { icon: BadgeCheck, title: 'Interview-ready focus', text: 'Projects explained through features, stack choices, and outcomes.' },
]

function About() {
  return (
    <section id="about" className="py-20">
      <div className="section-shell">
        <SectionHeader
          eyebrow="About"
          title="A MERN developer focused on practical web applications"
          description="I work across React, Node.js, Express, and MongoDB to build complete application flows. My current focus is creating polished interfaces backed by reliable full-stack features."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {strengths.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ delay: index * 0.08, duration: 0.42 }}
              >
                <div className="grid size-12 place-items-center rounded-xl bg-teal-50 text-teal-700 dark:bg-teal-500/10 dark:text-teal-300">
                  <Icon size={22} />
                </div>
                <h3 className="mt-5 text-lg font-bold text-slate-950 dark:text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.text}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default About
