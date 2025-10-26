export function MedicalNetwork() {
  // Données basées sur centre_sante et professionnel_santes
  const nodes = [
    { id: 1, name: 'CHU Central', type: 'center' },
    { id: 2, name: 'Dr. Dupont', type: 'professional' },
    { id: 3, name: 'Dr. Martin', type: 'professional' },
    { id: 4, name: 'Clinique Est', type: 'center' },
    { id: 5, name: 'Dr. Leclerc', type: 'professional' }
  ]

  const links = [
    { source: 1, target: 2, value: 15 },
    { source: 1, target: 3, value: 8 },
    { source: 4, target: 5, value: 12 }
  ]

  return (
    <div className="relative h-full w-full">
      <ForceGraph2D
        graphData={{ nodes, links }}
        nodeLabel="name"
        nodeAutoColorBy="type"
        linkDirectionalParticles="value"
        linkDirectionalParticleSpeed={0.005}
        nodeCanvasObject={(node, ctx) => {
          const size = node.type === 'center' ? 12 : 8
          ctx.fillStyle = node.type === 'center' ? '#10b981' : '#0ea5e9'
          ctx.beginPath()
          ctx.arc(node.x, node.y, size, 0, 2 * Math.PI, false)
          ctx.fill()
          
          // Label
          ctx.font = '10px sans-serif'
          ctx.textAlign = 'center'
          ctx.textBaseline = 'top'
          ctx.fillStyle = '#334155'
          ctx.fillText(node.name, node.x, node.y + size + 2)
        }}
      />
    </div>
  )
}