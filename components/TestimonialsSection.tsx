export default function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Priya Lakshmi',
      role: 'Parent, Class 12 CBSE',
      quote: 'Sai Yugan has been instrumental in my child\'s academic success. The personalized attention and structured approach have transformed their learning experience.',
      rating: 5,
      avatar: '👩‍🦱',
    },
    {
      name: 'Arjun Krishnan',
      role: 'JEE Student',
      quote: 'The JEE coaching here is exceptional. Teachers break down complex concepts beautifully and the practice materials are comprehensive. Highly recommended!',
      rating: 5,
      avatar: '👨‍🎓',
    },
    {
      name: 'Kavitha Sundaram',
      role: 'Class 10 ICSE',
      quote: 'My board exam scores improved significantly thanks to the rigorous yet supportive teaching environment at Sai Yugan. Best decision ever!',
      rating: 5,
      avatar: '👩‍🎓',
    },
  ]

  return (
    <section className="bg-gradient-to-br from-slate-50 to-slate-100 py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-blue-900 mb-4">
            Student & Parent Testimonials
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Real experiences from students and parents who&apos;ve benefited from our programs
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <span key={i} className="text-2xl">⭐</span>
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 mb-6 leading-relaxed italic">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              {/* Divider */}
              <div className="w-12 h-1 bg-gradient-to-r from-blue-900 to-yellow-400 mb-6"></div>

              {/* Author Info */}
              <div className="flex items-center gap-4">
                <div className="text-4xl">{testimonial.avatar}</div>
                <div>
                  <h4 className="font-heading font-bold text-blue-900">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
