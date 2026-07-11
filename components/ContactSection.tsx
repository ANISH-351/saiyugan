'use client'

import { useState } from 'react'
import { MapPin, Phone, Clock, Mail } from 'lucide-react'

export default function ContactSection() {
  const [formData, setFormData] = useState({
    studentName: '',
    parentPhone: '',
    class: '',
    board: '',
    modePreference: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    alert('Thank you for your enquiry! We will contact you soon.')
    setFormData({ studentName: '', parentPhone: '', class: '', board: '', modePreference: '' })
  }

  return (
    <section id="contact" className="bg-white py-16 md:py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-blue-900 mb-3 md:mb-4">
            Get In Touch
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-2">
            Contact us for more information or to schedule a consultation
          </p>
        </div>

        {/* Two Column Layout - Stacked on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {/* Left: Contact Information */}
          <div className="space-y-6 md:space-y-8">
            {/* Location */}
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-10 sm:h-12 w-10 sm:w-12 rounded-lg bg-blue-100">
                  <MapPin size={20} className="sm:w-6 sm:h-6 text-blue-900" />
                </div>
              </div>
              <div>
                <h3 className="font-heading font-bold text-base sm:text-lg text-blue-900 mb-2">
                  Location
                </h3>
                <p className="text-sm sm:text-base text-gray-600">
                  13(A)2, Gurusamy Pillai Street,<br/>
                  Anbu Nagar, Podanur,<br/>
                  Coimbatore - 641023
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-10 sm:h-12 w-10 sm:w-12 rounded-lg bg-yellow-100">
                  <Phone size={20} className="sm:w-6 sm:h-6 text-yellow-700" />
                </div>
              </div>
              <div>
                <h3 className="font-heading font-bold text-base sm:text-lg text-blue-900 mb-2">
                  Phone
                </h3>
                <p className="text-sm sm:text-base text-gray-600">
                  <a href="tel:096778 35945" className="hover:text-blue-900">
                    096778 35945
                  </a>
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-10 sm:h-12 w-10 sm:w-12 rounded-lg bg-green-100">
                  <Clock size={20} className="sm:w-6 sm:h-6 text-green-700" />
                </div>
              </div>
              <div>
                <h3 className="font-heading font-bold text-base sm:text-lg text-blue-900 mb-2">
                  Opening Hours
                </h3>
                <p className="text-sm sm:text-base text-gray-600">
                  Monday - Saturday: 9:00 AM - 6:00 PM<br/>
                  Sunday: Closed
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-10 sm:h-12 w-10 sm:w-12 rounded-lg bg-purple-100">
                  <Mail size={20} className="sm:w-6 sm:h-6 text-purple-700" />
                </div>
              </div>
              <div>
                <h3 className="font-heading font-bold text-base sm:text-lg text-blue-900 mb-2">
                  Email
                </h3>
                <p className="text-sm sm:text-base text-gray-600">
                  <a href="mailto:info@saiyugan.com" className="hover:text-blue-900">
                    info@saiyugan.com
                  </a>
                </p>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="mt-6 md:mt-8 h-48 sm:h-64 bg-gray-200 rounded-2xl flex items-center justify-center text-gray-600 text-sm sm:text-base">
              📍 Google Map Location
            </div>
          </div>

          {/* Right: Enquiry Form */}
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 sm:p-10">
            <h3 className="text-xl sm:text-2xl font-heading font-bold text-blue-900 mb-6">
              Send Us Your Details
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              {/* Student Name */}
              <div>
                <label className="block text-xs sm:text-sm font-semibold text-blue-900 mb-2">
                  Student Name *
                </label>
                <input
                  type="text"
                  name="studentName"
                  value={formData.studentName}
                  onChange={handleChange}
                  required
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900 bg-white"
                  placeholder="Enter student name"
                />
              </div>

              {/* Parent Phone */}
              <div>
                <label className="block text-xs sm:text-sm font-semibold text-blue-900 mb-2">
                  Parent Phone Number *
                </label>
                <input
                  type="tel"
                  name="parentPhone"
                  value={formData.parentPhone}
                  onChange={handleChange}
                  required
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900 bg-white"
                  placeholder="Enter phone number"
                />
              </div>

              {/* Class */}
              <div>
                <label className="block text-xs sm:text-sm font-semibold text-blue-900 mb-2">
                  Class *
                </label>
                <select
                  name="class"
                  value={formData.class}
                  onChange={handleChange}
                  required
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900 bg-white"
                >
                  <option value="">Select Class</option>
                  {Array.from({ length: 12 }, (_, i) => (
                    <option key={i + 1} value={`Class ${i + 1}`}>
                      Class {i + 1}
                    </option>
                  ))}
                </select>
              </div>

              {/* Board */}
              <div>
                <label className="block text-xs sm:text-sm font-semibold text-blue-900 mb-2">
                  Board *
                </label>
                <select
                  name="board"
                  value={formData.board}
                  onChange={handleChange}
                  required
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900 bg-white"
                >
                  <option value="">Select Board</option>
                  <option value="CBSE">CBSE</option>
                  <option value="ICSE">ICSE</option>
                  <option value="IGCSE">IGCSE</option>
                  <option value="IB">IB</option>
                  <option value="State Board">State Board</option>
                  <option value="NIOS">NIOS</option>
                </select>
              </div>

              {/* Mode Preference */}
              <div>
                <label className="block text-xs sm:text-sm font-semibold text-blue-900 mb-2">
                  Preferred Learning Mode
                </label>
                <select
                  name="modePreference"
                  value={formData.modePreference}
                  onChange={handleChange}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900 bg-white"
                >
                  <option value="">Select Mode</option>
                  <option value="Online">Online</option>
                  <option value="Offline">Offline</option>
                  <option value="Hybrid">Hybrid</option>
                </select>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full px-4 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base bg-yellow-400 text-blue-900 font-bold rounded-lg hover:bg-yellow-300 transition-all duration-300 shadow-md hover:shadow-lg mt-6 sm:mt-8"
              >
                Submit Enquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
