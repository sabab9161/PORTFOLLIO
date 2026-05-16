import { motion } from 'framer-motion'
import { CheckCircle2, ExternalLink, GitBranch } from 'lucide-react'

function ProjectCard({ project, index }) {
  const Icon = project.icon

  return (
    <motion.article
      className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:border-teal-300 hover:shadow-2xl hover:shadow-teal-900/10 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-teal-500/70 dark:hover:shadow-black/30"
      layout
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      transition={{ delay: index * 0.08, duration: 0.42, ease: 'easeOut' }}
    >
      <div className={`h-2 bg-gradient-to-r ${project.accent}`} />
      <div className="p-6 sm:p-7">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="grid size-14 place-items-center rounded-2xl bg-slate-100 text-slate-900 transition group-hover:bg-teal-50 group-hover:text-teal-700 dark:bg-slate-800 dark:text-white dark:group-hover:bg-teal-500/10 dark:group-hover:text-teal-300">
              <Icon size={27} />
            </span>
            <div>
              <h3 className="text-2xl font-bold text-slate-950 dark:text-white">{project.title}</h3>
              <p className="mt-1 text-sm font-semibold text-teal-700 dark:text-teal-300">{project.subtitle}</p>
            </div>
          </div>
          <span className="w-fit rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 dark:border-slate-700 dark:text-slate-300">
            {project.category}
          </span>
        </div>

        <p className="mt-6 leading-7 text-slate-600 dark:text-slate-300">{project.summary}</p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {project.features.map((feature) => (
            <div key={feature} className="flex items-center gap-3 rounded-2xl bg-slate-50 px-3 py-2 text-sm text-slate-700 dark:bg-slate-950 dark:text-slate-200">
              <CheckCircle2 className="shrink-0 text-teal-600 dark:text-teal-300" size={18} />
              <span>{feature}</span>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span key={tech} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          {project.liveUrl ? (
            <a
              className="inline-flex items-center gap-2 rounded-full bg-teal-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-600/20 transition hover:-translate-y-0.5 hover:bg-teal-700 hover:shadow-teal-600/30"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Live Demo <ExternalLink size={17} />
            </a>
          ) : null}
          <a
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:border-teal-500 hover:text-teal-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-teal-400 dark:hover:text-teal-300"
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub <GitBranch size={17} />
          </a>
        </div>
      </div>
    </motion.article>
  )
}

export default ProjectCard
