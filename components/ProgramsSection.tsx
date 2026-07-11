export default function ProgramsSection() {
  const programs = [
    {
      title: 'Primary Classes',
      subtitle: 'Class 1–5',
      description: 'Foundation building with interactive learning methods',
      icon: '🎨',
      color: '#EAF4FF',
      accentColor: '#1A3A8F',
    },
    {
      title: 'Middle School',
      subtitle: 'Class 6–8',
      description: 'Strong fundamentals with concept clarity',
      icon: '📐',
      color: '#F4F1FF',
      accentColor: '#7C3AED',
    },
    {
      title: 'Secondary',
      subtitle: 'Class 9–10',
      description: 'Board exam preparation and practical learning',
      icon: '🔬',
      color: '#EAFBF3',
      accentColor: '#059669',
    },
    {
      title: 'Higher Secondary',
      subtitle: 'Class 11–12',
      description: 'Advanced coaching for competitive exams',
      icon: '🚀',
      color: '#FFF4EA',
      accentColor: '#EA580C',
    },
    {
      title: 'JEE & NEET Coaching',
      subtitle: 'Competitive Exams',
      description: 'Specialized training for engineering and medical entrance',
      icon: '🎯',
      color: '#F2FCFF',
      accentColor: '#0891B2',
    },
    {
      title: 'Teacher Training',
      subtitle: 'Professional Development',
      description: 'Courses for educator professional growth',
      icon: '👨‍🏫',
      color: '#F8F9FB',
      accentColor: '#475569',
    },
  ]

  return (
    <section className="bg-gradient-to-br from-slate-50 to-slate-100 py-16 md:py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-blue-900 mb-3 md:mb-4">
            Our Programs
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-2">
            Comprehensive education programs tailored for every student
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {programs.map((program, index) => (
            <div
              key={index}
              className="group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer h-full"
              style={{ backgroundColor: program.color }}
            >
              {/* Card Header with Accent */}
              <div
                className="h-2"
                style={{ backgroundColor: program.accentColor }}
              ></div>

              <div className="p-6 sm:p-8">
                {/* Icon */}
                <div className="text-4xl sm:text-5xl mb-4 group-hover:scale-110 transition-transform inline-block">
                  {program.icon}
                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-heading font-bold text-blue-900 mb-1">
                  {program.title}
                </h3>
                <p
                  className="text-xs sm:text-sm font-semibold mb-3 sm:mb-4"
                  style={{ color: program.accentColor }}
                >
                  {program.subtitle}
                </p>

                {/* Description */}
                <p className="text-sm sm:text-base text-gray-700 mb-4 sm:mb-6">
                  {program.description}
                </p>

                {/* Learn More Link */}
                <div className="flex items-center gap-2 font-semibold text-blue-900 group-hover:gap-3 transition-all">
                  <span>Learn More</span>
                  <span className="text-lg sm:text-xl">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
