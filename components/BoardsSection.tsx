import { BookOpen } from 'lucide-react'

export default function BoardsSection() {
  const boards = [
    { name: 'CBSE', icon: '📖', color: 'from-blue-400 to-blue-600' },
    { name: 'ICSE', icon: '📚', color: 'from-purple-400 to-purple-600' },
    { name: 'IGCSE', icon: '🌍', color: 'from-green-400 to-green-600' },
    { name: 'IB Board', icon: '🎓', color: 'from-orange-400 to-orange-600' },
    { name: 'State Board', icon: '📋', color: 'from-pink-400 to-pink-600' },
    { name: 'NIOS', icon: '💻', color: 'from-cyan-400 to-cyan-600' },
  ]

  return (
    <section className="bg-white py-16 md:py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-blue-900 mb-3 md:mb-4">
            Boards We Cover
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-2">
            We provide comprehensive tuition for all major educational boards
          </p>
        </div>

        {/* Boards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {boards.map((board, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-6 sm:p-8 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-t-4 border-blue-900 cursor-pointer"
            >
              <div className={`w-14 sm:w-16 h-14 sm:h-16 bg-gradient-to-br ${board.color} rounded-xl flex items-center justify-center text-2xl sm:text-3xl mb-6 group-hover:scale-110 transition-transform`}>
                {board.icon}
              </div>
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-blue-900 mb-3">
                {board.name}
              </h3>
              <p className="text-sm sm:text-base text-gray-600">
                Comprehensive curriculum aligned with {board.name} standards
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
