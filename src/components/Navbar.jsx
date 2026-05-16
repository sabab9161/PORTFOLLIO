import { useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'

function Navbar({ activeSection, darkMode, navItems, onToggleTheme }) {
  const [isOpen, setIsOpen] = useState(false)

  const linkClass = (id) =>
    `rounded-full px-3 py-2 text-sm font-medium transition ${
      activeSection === id
        ? 'bg-teal-600 text-white shadow-sm shadow-teal-900/20'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
    }`

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/82">
      <nav className="section-shell flex h-18 items-center justify-between gap-4">
        <a href="#home" className="flex items-center gap-3" onClick={() => setIsOpen(false)}>
          <span className="grid size-10 place-items-center rounded-xl bg-slate-950 text-sm font-bold text-white dark:bg-white dark:text-slate-950">
            SH
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-bold text-slate-950 dark:text-white">Sabab Hussain</span>
            <span className="block text-xs text-slate-500 dark:text-slate-400">MERN Developer</span>
          </span>
        </a>

        <div className="hidden items-center gap-1 rounded-full border border-slate-200 bg-white p-1 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:flex">
          {navItems.map((item) => (
            <a key={item.id} className={linkClass(item.id)} href={`#${item.id}`}>
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            aria-label="Toggle color theme"
            className="grid size-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-teal-400 hover:text-teal-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-teal-400"
            type="button"
            onClick={onToggleTheme}
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            aria-label="Toggle navigation menu"
            className="grid size-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 lg:hidden"
            type="button"
            onClick={() => setIsOpen((value) => !value)}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {isOpen ? (
        <div className="border-t border-slate-200 bg-white px-4 py-4 dark:border-slate-800 dark:bg-slate-950 lg:hidden">
          <div className="mx-auto grid max-w-sm gap-2">
            {navItems.map((item) => (
              <a key={item.id} className={linkClass(item.id)} href={`#${item.id}`} onClick={() => setIsOpen(false)}>
                {item.label}
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  )
}

export default Navbar
