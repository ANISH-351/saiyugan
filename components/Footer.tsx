export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-heading font-bold mb-2">Sai Yugan</h3>
            <p className="text-blue-100 text-sm mb-4">
              Tuition & Training Center
            </p>
            <p className="text-blue-200 text-sm italic">
              "Scan • Focus • Learn • Recall & Reflect"
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'Courses', 'Boards', 'About', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-blue-100 hover:text-yellow-400 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-heading font-bold mb-4">Programs</h4>
            <ul className="space-y-2 text-sm">
              {['Classes 1-5', 'Classes 6-8', 'Classes 9-10', 'Classes 11-12', 'JEE & NEET'].map((prog) => (
                <li key={prog}>
                  <span className="text-blue-100 hover:text-yellow-400">
                    {prog}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Affiliation */}
          <div>
            <h4 className="font-heading font-bold mb-4">Affiliation</h4>
            <p className="text-blue-100 text-sm mb-4">
              Member of Tamil Nadu State Tuition Centre Co-operative Association (TNTSCCA)
            </p>
            <div className="text-2xl">✓</div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-blue-700 py-8"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row items-center justify-between">
          <p className="text-blue-200 text-sm text-center md:text-left">
            © {new Date().getFullYear()} Sai Yugan Tuition & Training Center. All rights reserved.
          </p>

          {/* Social Media Links (if needed) */}
          <div className="flex gap-4 mt-4 md:mt-0">
            <span className="text-blue-300 text-sm">Made with ❤️ for Education</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
