import { useState } from 'react'
import { projectFilters, projects } from '../data/portfolio'
import ProjectCard from './ProjectCard'
import SectionHeader from './SectionHeader'

function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')
  const filteredProjects =
    activeFilter === 'All' ? projects : projects.filter((project) => project.category === activeFilter)

  return (
    <section id="projects" className="py-20">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Projects"
          title="Placement-ready MERN project work"
          description="Project cards are structured for interview discussion: what the app does, the main features, and the stack behind it."
        />
        <div className="mb-8 flex flex-wrap justify-center gap-3">
          {projectFilters.map((filter) => (
            <button
              key={filter}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                activeFilter === filter
                  ? 'bg-teal-600 text-white shadow-lg shadow-teal-600/20'
                  : 'border border-slate-200 bg-white text-slate-700 hover:border-teal-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
              }`}
              type="button"
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
