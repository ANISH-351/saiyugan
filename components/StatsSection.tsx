export default function StatsSection() {
  const stats = [
    { label: 'Established', value: '2022', icon: '📅' },
    { label: 'Classes', value: '1–12', icon: '📚' },
    { label: 'Boards Covered', value: '6+', icon: '🌐' },
    { label: 'Learning Modes', value: 'Online & Offline', icon: '💻' },
  ]

  return (
    <section className="bg-blue-900 py-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl mb-4">{stat.icon}</div>
              <h3 className="text-4xl md:text-5xl font-heading font-bold text-yellow-400 mb-2">
                {stat.value}
              </h3>
              <p className="text-blue-100 text-lg">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
