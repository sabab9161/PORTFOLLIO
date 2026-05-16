import SocialLinks from './SocialLinks'

function Footer() {
  return (
    <footer className="relative overflow-hidden bg-slate-950 py-10 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(20,184,166,0.18),transparent_30%),radial-gradient(circle_at_80%_0%,rgba(59,130,246,0.14),transparent_28%)]" />
      <div className="section-shell relative flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
        <div>
          <p className="text-base font-bold text-white">Sabab Hussain</p>
          <p className="mt-1 text-sm text-slate-300">
            &copy; {new Date().getFullYear()} Built with React, Vite, Tailwind CSS, and Framer Motion.
          </p>
        </div>
        <div className="flex flex-col items-center gap-3 sm:items-end">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-200">Connect</p>
          <SocialLinks variant="footer" />
        </div>
      </div>
    </footer>
  )
}

export default Footer
