'use client'

import useEmblaCarousel from 'embla-carousel-react'
import { useState, useEffect } from 'react'

export default function TeachingMethodSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true })
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([])

  useEffect(() => {
    if (!emblaApi) return
    setScrollSnaps(emblaApi.scrollSnapList())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedIndex())
    }

    emblaApi.on('select', onSelect)
    return () => {
      emblaApi.off('select', onSelect)
    }
  }, [emblaApi])

  const steps = [
    {
      number: 1,
      title: 'SCAN',
      description: 'Overview of the topic',
      color: 'from-blue-400 to-blue-600',
      icon: '🔍',
    },
    {
      number: 2,
      title: 'FOCUS',
      description: 'Deep understanding',
      color: 'from-yellow-400 to-yellow-600',
      icon: '🎯',
    },
    {
      number: 3,
      title: 'LEARN',
      description: 'Concept mastery',
      color: 'from-green-400 to-green-600',
      icon: '📚',
    },
    {
      number: 4,
      title: 'RECALL & REFLECT',
      description: 'Testing and consolidation',
      color: 'from-purple-400 to-purple-600',
      icon: '💭',
    },
  ]

  return (
    <section className="bg-gradient-to-br from-blue-900 to-blue-800 py-16 md:py-20 px-4 sm:px-6 lg:px-8 text-white">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mb-3 md:mb-4">
            Scan • Focus • Learn • Recall & Reflect
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-blue-100 max-w-2xl mx-auto px-2">
            Our proprietary teaching methodology designed for comprehensive learning
          </p>
        </div>

        {/* Desktop Timeline - Hidden on small screens */}
        <div className="hidden md:grid grid-cols-4 gap-6 mb-12">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Circle with Icon */}
              <div className={`w-20 h-20 mx-auto bg-gradient-to-br ${step.color} rounded-full flex items-center justify-center text-3xl font-bold mb-6 shadow-lg`}>
                <span className="text-white">{step.icon}</span>
              </div>

              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="absolute top-10 left-1/2 w-full h-1 bg-white/30 transform translate-x-10 -translate-y-1/2"></div>
              )}

              {/* Card Content */}
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 text-center">
                <h3 className="text-2xl font-heading font-bold mb-2">{step.title}</h3>
                <p className="text-blue-100 text-sm">{step.description}</p>
                <div className="mt-4 text-4xl font-bold text-white/30">{step.number}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Carousel - Visible only on small screens */}
        <div className="md:hidden mb-12">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-4">
              {steps.map((step, index) => (
                <div key={index} className="flex-shrink-0 w-full sm:w-80 sm:mx-auto">
                  <div className="relative">
                    {/* Circle with Icon */}
                    <div className={`w-20 h-20 mx-auto bg-gradient-to-br ${step.color} rounded-full flex items-center justify-center text-3xl font-bold mb-6 shadow-lg`}>
                      <span className="text-white">{step.icon}</span>
                    </div>

                    {/* Card Content */}
                    <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 text-center">
                      <h3 className="text-xl sm:text-2xl font-heading font-bold mb-2">{step.title}</h3>
                      <p className="text-blue-100 text-sm sm:text-base">{step.description}</p>
                      <div className="mt-4 text-3xl sm:text-4xl font-bold text-white/30">{step.number}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Carousel Navigation Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {scrollSnaps.map((_, index) => (
              <button
                key={index}
                onClick={() => emblaApi?.scrollTo(index)}
                className={`h-3 rounded-full transition-all ${
                  index === selectedIndex ? 'bg-white w-8' : 'bg-white/40 w-3'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Benefits Row - Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 mt-12 pt-12 border-t border-white/20">
          <div className="text-center">
            <div className="text-3xl md:text-4xl mb-3">✨</div>
            <h4 className="text-base md:text-lg font-bold mb-2">Structured Approach</h4>
            <p className="text-blue-100 text-sm md:text-base">Systematic learning methodology</p>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl mb-3">🎓</div>
            <h4 className="text-base md:text-lg font-bold mb-2">Active Engagement</h4>
            <p className="text-blue-100 text-sm md:text-base">Student-centered learning</p>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl mb-3">📈</div>
            <h4 className="text-base md:text-lg font-bold mb-2">Measurable Progress</h4>
            <p className="text-blue-100 text-sm md:text-base">Continuous assessment & feedback</p>
          </div>
        </div>
      </div>
    </section>
  )
}
