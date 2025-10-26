import { motion } from "framer-motion"

interface HealthStatsProps {
  icon: string
  value: number
  label: string
  trend: string
  color: string
}

export function HealthStats({ icon, value, label, trend, color }: HealthStatsProps) {
  const colors = {
    purple: 'from-purple-500 to-violet-600',
    blue: 'from-blue-500 to-cyan-600',
    teal: 'from-teal-500 to-emerald-600',
    indigo: 'from-indigo-500 to-blue-600',
    green: 'from-green-500 to-teal-600',
    amber: 'from-amber-500 to-orange-600'
  }

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className={`relative overflow-hidden rounded-xl bg-gradient-to-br ${colors[color]} p-5 text-white shadow-md`}
    >
      <div className="absolute -right-5 -top-5 opacity-20">
        <MedicalIcon type={icon} size={80} />
      </div>
      <div className="relative z-10">
        <p className="text-sm font-medium">{label}</p>
        <p className="mt-2 text-3xl font-bold">{value.toLocaleString()}</p>
        <div className="mt-3 flex items-center">
          <TrendArrow trend={trend} />
          <span className="ml-2 text-xs font-medium">{trend} ce mois</span>
        </div>
      </div>
    </motion.div>
  )
}