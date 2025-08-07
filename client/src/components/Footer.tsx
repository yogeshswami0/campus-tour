export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div data-testid="footer-brand">
            <div className="flex items-center space-x-2 mb-4">
              <i className="fas fa-graduation-cap text-2xl text-academic-blue"></i>
              <span className="text-xl font-bold">Campus Tour</span>
            </div>
            <p className="text-gray-400 mb-4">
              Explore India's top colleges with comprehensive information, social features, and smart tools.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="social-twitter">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="social-facebook">
                <i className="fab fa-facebook"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="social-instagram">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="social-linkedin">
                <i className="fab fa-linkedin"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div data-testid="footer-quick-links">
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="/" className="text-gray-400 hover:text-white transition-colors" data-testid="footer-home">
                  Home
                </a>
              </li>
              <li>
                <a href="/explore" className="text-gray-400 hover:text-white transition-colors" data-testid="footer-explore">
                  Explore Colleges
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="footer-rankings">
                  NIRF Rankings
                </a>
              </li>
              <li>
                <a href="/predictor" className="text-gray-400 hover:text-white transition-colors" data-testid="footer-predictor">
                  College Predictor
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="footer-add-college">
                  Add College
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div data-testid="footer-resources">
            <h3 className="text-lg font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="footer-placement-reports">
                  Placement Reports
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="footer-cutoff-analysis">
                  Cutoff Analysis
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="footer-campus-tours">
                  Campus Tours
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="footer-student-reviews">
                  Student Reviews
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors" data-testid="footer-faq">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div data-testid="footer-contact">
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-gray-400">
              <li data-testid="contact-email">
                <i className="fas fa-envelope mr-2"></i>
                support@campustour.com
              </li>
              <li data-testid="contact-phone">
                <i className="fas fa-phone mr-2"></i>
                +91 98765 43210
              </li>
              <li data-testid="contact-address">
                <i className="fas fa-map-marker-alt mr-2"></i>
                New Delhi, India
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm" data-testid="copyright">
            © 2024 Campus Tour. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors" data-testid="footer-privacy">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors" data-testid="footer-terms">
              Terms of Service
            </a>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors" data-testid="footer-data-sources">
              Data Sources
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
