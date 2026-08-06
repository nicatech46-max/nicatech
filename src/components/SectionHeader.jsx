import { motion } from 'framer-motion'

export default function SectionHeader({ eyebrow, title, subtitle, center = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
      className={`mb-10 ${center ? 'text-center mx-auto' : ''}`}
    >
      {eyebrow && (
        <div className="inline-block text-xs uppercase tracking-[0.2em] font-bold text-caribe-600 dark:text-caribe-300 bg-caribe-50 dark:bg-caribe-900/40 px-3 py-1 rounded-full">
          {eyebrow}
        </div>
      )}
      <h2 className="section-title mt-3">{title}</h2>
      {subtitle && <p className="section-sub mt-3">{subtitle}</p>}
    </motion.div>
  )
}
