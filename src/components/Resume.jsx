import { useState } from 'react'
import { motion } from 'framer-motion'
import { Download, Eye, FileText, X } from 'lucide-react'
import { profile, projects, skills } from '../data/portfolio'
import SectionHeader from './SectionHeader'

function Resume() {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)
  const primarySkills = skills.slice(0, 8).map((skill) => skill.name)
  const resumeUrl = `${import.meta.env.BASE_URL}resume.pdf`

  return (
    <section id="resume" className="border-y border-slate-200 bg-white py-20 dark:border-slate-800 dark:bg-slate-900/50">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Resume"
          title="Resume preview and download"
          description="A concise resume snapshot highlighting training, MERN stack skills, and the two main projects."
        />
        <motion.div
          className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-sm dark:border-slate-800 dark:bg-slate-950"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          whileHover={{ y: -4 }}
          transition={{ duration: 0.35 }}
        >
          <div className="h-2 bg-gradient-to-r from-teal-500 via-sky-500 to-indigo-500" />
          <div className="grid gap-6 p-6 md:grid-cols-[auto_1fr_auto] md:items-center">
            <div className="grid size-16 place-items-center rounded-2xl bg-white text-teal-700 shadow-sm dark:bg-slate-900 dark:text-teal-300">
              <FileText size={30} />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-950 dark:text-white">{profile.name}</h3>
              <p className="mt-2 text-slate-600 dark:text-slate-300">{profile.title}</p>
              <p className="mt-4 text-sm leading-6 text-slate-500 dark:text-slate-400">
                Skills: {primarySkills.join(', ')}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-teal-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                type="button"
                onClick={() => setIsPreviewOpen(true)}
              >
                Preview <Eye size={18} />
              </button>
              <a
                className="inline-flex items-center gap-2 rounded-full bg-teal-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-600/20 transition hover:-translate-y-0.5 hover:bg-teal-700 hover:shadow-teal-600/30"
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Download Resume <Download size={18} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {isPreviewOpen ? (
        <div className="fixed inset-0 z-[60] grid place-items-center bg-slate-950/70 p-4 backdrop-blur-sm">
          <motion.div
            className="max-h-[86vh] w-full max-w-3xl overflow-auto rounded-3xl bg-white p-6 text-slate-900 shadow-2xl dark:bg-slate-900 dark:text-slate-100"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
              <div>
                <h3 className="text-2xl font-black">{profile.name}</h3>
                <p className="mt-1 text-sm text-teal-700 dark:text-teal-300">{profile.title}</p>
              </div>
              <button className="rounded-full p-2 hover:bg-slate-100 dark:hover:bg-slate-800" type="button" onClick={() => setIsPreviewOpen(false)} aria-label="Close resume preview">
                <X size={20} />
              </button>
            </div>
            <div className="mt-5 space-y-5 text-sm leading-6">
              <section>
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
                  <iframe className="h-[60vh] w-full" src={resumeUrl} title="Resume preview" />
                </div>
                <a
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-teal-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-700"
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Download Resume <Download size={18} />
                </a>
              </section>
              <section>
                <h4 className="font-bold uppercase tracking-[0.18em] text-slate-500">Training</h4>
                <p className="mt-2">{profile.training}</p>
              </section>
              <section>
                <h4 className="font-bold uppercase tracking-[0.18em] text-slate-500">Skills</h4>
                <p className="mt-2">{skills.map((skill) => skill.name).join(', ')}</p>
              </section>
              <section>
                <h4 className="font-bold uppercase tracking-[0.18em] text-slate-500">Projects</h4>
                <div className="mt-2 space-y-4">
                  {projects.map((project) => (
                    <div key={project.title}>
                      <p className="font-bold">{project.title} - {project.subtitle}</p>
                      <p className="text-slate-600 dark:text-slate-300">{project.features.join(', ')}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </motion.div>
        </div>
      ) : null}
    </section>
  )
}

export default Resume
