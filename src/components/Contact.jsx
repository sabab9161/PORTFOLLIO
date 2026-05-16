import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import { motion } from 'framer-motion'
import { Mail, MapPin, Send } from 'lucide-react'
import { profile } from '../data/portfolio'
import SectionHeader from './SectionHeader'
import SocialLinks from './SocialLinks'

function Contact() {
  const formRef = useRef(null)
  const [status, setStatus] = useState({ type: '', message: '' })
  const [isSending, setIsSending] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

    if (!serviceId || !templateId || !publicKey) {
      setStatus({
        type: 'error',
        message: 'Add VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY to .env.',
      })
      return
    }

    setIsSending(true)
    setStatus({ type: '', message: '' })

    try {
      await emailjs.sendForm(serviceId, templateId, formRef.current, { publicKey })
      formRef.current.reset()
      setStatus({ type: 'success', message: 'Message sent successfully.' })
    } catch {
      setStatus({ type: 'error', message: 'Message could not be sent. Check EmailJS settings and try again.' })
    } finally {
      setIsSending(false)
    }
  }

  return (
    <section id="contact" className="border-t border-slate-200 bg-white py-20 dark:border-slate-800 dark:bg-slate-900/50">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Contact"
          title="Let us discuss a role, internship, or project"
          description="Use the form for EmailJS delivery, or reach out directly by email or LinkedIn."
        />
        <div className="grid gap-7 lg:grid-cols-[0.8fr_1.2fr]">
          <motion.div
            className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-950"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.35 }}
          >
            <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-teal-500 via-sky-500 to-indigo-500" />
            <h3 className="text-2xl font-bold text-slate-950 dark:text-white">Contact details</h3>
            <div className="mt-6 space-y-4">
              <a className="flex items-center gap-3 text-slate-700 hover:text-teal-700 dark:text-slate-300 dark:hover:text-teal-300" href={`mailto:${profile.email}`}>
                <Mail size={20} /> {profile.email}
              </a>
              <p className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                <MapPin size={20} /> India
              </p>
            </div>
            <div className="mt-8 border-t border-slate-200 pt-6 dark:border-slate-800">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                Social profiles
              </p>
              <SocialLinks className="mt-4" variant="contact" />
            </div>
          </motion.div>

          <motion.form
            ref={formRef}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            onSubmit={handleSubmit}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
                Name
                <input className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white" name="from_name" required placeholder="Your name" />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
                Email
                <input className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white" name="reply_to" required type="email" placeholder="you@example.com" />
              </label>
            </div>
            <label className="mt-4 grid gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
              Subject
              <input className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white" name="subject" required placeholder="Interview opportunity" />
            </label>
            <label className="mt-4 grid gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
              Message
              <textarea className="min-h-36 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white" name="message" required placeholder="Write your message..." />
            </label>
            {status.message ? (
              <p className={`mt-4 rounded-2xl px-4 py-3 text-sm font-semibold ${status.type === 'success' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300' : 'bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-300'}`}>
                {status.message}
              </p>
            ) : null}
            <button className="mt-5 inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-slate-950 dark:hover:bg-teal-200" type="submit" disabled={isSending}>
              {isSending ? 'Sending...' : 'Send Message'} <Send size={18} />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

export default Contact
