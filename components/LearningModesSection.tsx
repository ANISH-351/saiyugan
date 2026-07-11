export default function LearningModesSection() {
  const modes = [
    {
      title: 'In-Person Classes',
      features: ['Small batches', 'Interactive teaching', 'Regular assessments', 'Personalized feedback'],
      icon: '🏫',
      color: 'from-blue-400 to-blue-600',
    },
    {
      title: 'Online Classes',
      features: ['Live sessions', 'Recorded lectures', 'Digital materials', 'Flexible scheduling'],
      icon: '💻',
      color: 'from-purple-400 to-purple-600',
    },
  ]

  return (
    <section className="bg-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-blue-900 mb-4">
            Online & Offline Learning
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose the learning mode that works best for you
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid md:grid-cols-2 gap-12">
          {modes.map((mode, index) => (
            <div
              key={index}
              className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Background Gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${mode.color} opacity-0 group-hover:opacity-5 transition-opacity`}
              ></div>

              {/* Content */}
              <div className="relative z-10 p-10">
                {/* Icon */}
                <div className="text-6xl mb-6">{mode.icon}</div>

                {/* Title */}
                <h3 className="text-3xl font-heading font-bold text-blue-900 mb-6">
                  {mode.title}
                </h3>

                {/* Features List */}
                <ul className="space-y-3 mb-8">
                  {mode.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-2xl">✓</span>
                      <span className="text-gray-700 font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button
                  className={`w-full px-6 py-3 bg-gradient-to-r ${mode.color} text-white font-bold rounded-lg hover:shadow-lg transition-all group-hover:scale-105`}
                >
                  Explore {mode.title}
                </button>
              </div>

              {/* Border */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-200 rounded-2xl transition-colors"></div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-10 text-center">
          <h3 className="text-2xl font-heading font-bold text-blue-900 mb-4">
            Hybrid Learning Available
          </h3>
          <p className="text-gray-700 mb-6">
            Mix and match between online and offline classes based on your schedule
          </p>
          <button className="px-8 py-3 bg-blue-900 text-white font-bold rounded-lg hover:bg-blue-800 transition-all">
            Learn More
          </button>
        </div>
      </div>
    </section>
  )
}
