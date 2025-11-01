export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold text-secondary mb-4">Abc Legal</h3>
            <p className="text-primary-foreground/80">
              A full-service law firm dedicated to delivering justice with honesty and excellence across all practice
              areas.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-secondary mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="hover:text-secondary transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-secondary transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#practice" className="hover:text-secondary transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#team" className="hover:text-secondary transition-colors">
                  Team
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-secondary transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold text-secondary mb-4">Contact</h3>
            <div className="space-y-2 text-primary-foreground/80">
              <p>📍 Sector 18, Noida, UP 201301</p>
              <p>📞 +91 1234567890</p>
              <p>✉️ contact@abclegal.in</p>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center text-primary-foreground/80">
          <p>© 2025 Ejusgro. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
