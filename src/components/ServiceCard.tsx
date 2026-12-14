import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import StackBadges from './StackBadges'
import type { StackItem } from './StackBadges'

interface Props {
  icon: LucideIcon
  title: string
  desc: string
  stack: StackItem[]
  // Stagger delay of the reveal animation, in seconds
  delay?: number
}

export default function ServiceCard({ icon: Icon, title, desc, stack, delay = 0 }: Props) {
  return (
    <motion.div
      className="bg-white/5 border border-white/10 rounded-2xl p-8 flex flex-col hover:border-violet-500/50 transition-colors"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
    >
      <div className="w-12 h-12 bg-violet-600/20 rounded-xl flex items-center justify-center mb-6">
        <Icon className="text-violet-400" size={24} />
      </div>
      <h3 className="text-xl font-semibold text-white mb-3">{title}</h3>
      {/* flex-1 keeps the badges aligned at the bottom when descriptions differ in length */}
      <p className="text-gray-400 leading-relaxed mb-6 flex-1">{desc}</p>
      <StackBadges items={stack} />
    </motion.div>
  )
}
