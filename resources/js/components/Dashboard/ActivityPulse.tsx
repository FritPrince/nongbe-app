export function ActivityPulse() {
  // Données basées sur vos tables consultation et prescription
  const data = [
    { name: 'Lun', consultations: 24, prescriptions: 18 },
    { name: 'Mar', consultations: 32, prescriptions: 25 },
    { name: 'Mer', consultations: 28, prescriptions: 22 },
    { name: 'Jeu', consultations: 41, prescriptions: 35 },
    { name: 'Ven', consultations: 38, prescriptions: 30 },
    { name: 'Sam', consultations: 15, prescriptions: 12 },
    { name: 'Dim', consultations: 8, prescriptions: 5 }
  ]

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data}>
        <defs>
          <linearGradient id="consultationColor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.8}/>
            <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
          </linearGradient>
          <linearGradient id="prescriptionColor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
            <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip 
          contentStyle={{ 
            borderRadius: '12px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
          }}
        />
        <Area 
          type="monotone" 
          dataKey="consultations" 
          stroke="#0ea5e9" 
          fillOpacity={1} 
          fill="url(#consultationColor)" 
          strokeWidth={3}
          activeDot={{ r: 6 }}
        />
        <Area 
          type="monotone" 
          dataKey="prescriptions" 
          stroke="#10b981" 
          fillOpacity={1} 
          fill="url(#prescriptionColor)" 
          strokeWidth={3}
          activeDot={{ r: 6 }}
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}