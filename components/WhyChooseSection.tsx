export default function WhyChooseSection() {
  const features = [
    {
      title: 'All Boards Covered',
      description: 'CBSE, ICSE, IGCSE, IB, State, NIOS',
      icon: '🌐',
      color: 'from-blue-400 to-blue-600',
    },
    {
      title: 'Both Online & Offline',
      description: 'Flexible learning options for everyone',
      icon: '💻',
      color: 'from-purple-400 to-purple-600',
    },
    {
      title: 'Personalized Attention',
      description: 'Customized learning and engagement plan',
      icon: '👥',
      color: 'from-green-400 to-green-600',
    },
    {
      title: 'TNTSCCA Affiliated',
      description: 'Recognized and trusted institution',
      icon: '🏆',
      color: 'from-yellow-400 to-yellow-600',
    },
  ]

  return (
    <section className="bg-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-blue-900 mb-4">
            Why Choose Sai Yugan
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We&apos;re committed to providing premium education with personalized care
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              {/* Gradient Background */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity`}
              ></div>

              {/* Content */}
              <div className="relative z-10">
                <div className="text-5xl mb-6">{feature.icon}</div>
                <h3 className="text-2xl font-heading font-bold text-blue-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {feature.description}
                </p>

                {/* Decorative Element */}
                <div className="mt-6 w-12 h-1 bg-gradient-to-r from-blue-900 to-yellow-400 group-hover:w-full transition-all duration-300"></div>
              </div>

              {/* Border */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-blue-200 rounded-2xl transition-colors"></div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <p className="text-lg text-gray-700 mb-6">
            Join hundreds of students who have achieved their academic goals with us
          </p>
          <button className="px-8 py-3 bg-blue-900 text-white font-bold rounded-lg hover:bg-blue-800 transition-all hover:shadow-lg hover:scale-105">
            Start Your Journey
          </button>
        </div>
      </div>
    </section>
  )
}
