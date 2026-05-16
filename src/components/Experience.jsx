import { motion } from 'framer-motion'
import { CalendarDays, GraduationCap, MapPin } from 'lucide-react'
import { profile } from '../data/portfolio'
import SectionHeader from './SectionHeader'

function Experience() {
  return (
    <section id="experience" className="py-20">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Training"
          title="MERN stack training and hands-on development"
          description="Focused learning backed by practical implementation in authentication, frontend flows, backend APIs, and MongoDB-backed features."
        />
        <motion.div
          className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-teal-50 text-teal-700 dark:bg-teal-500/10 dark:text-teal-300">
              <GraduationCap size={28} />
            </span>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-slate-950 dark:text-white">MERN Stack Developer Training</h3>
              <p className="mt-2 text-slate-600 dark:text-slate-300">{profile.training}</p>
              <div className="mt-5 flex flex-wrap gap-3 text-sm text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 dark:bg-slate-800">
                  <CalendarDays size={16} /> 45 Days
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 dark:bg-slate-800">
                  <MapPin size={16} /> GrasTech
                </span>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {['React component development', 'Node and Express API patterns', 'MongoDB CRUD workflows', 'Authentication and protected routes'].map((item) => (
                  <div key={item} className="rounded-2xl border border-slate-200 p-4 text-sm font-medium text-slate-700 dark:border-slate-800 dark:text-slate-200">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience
