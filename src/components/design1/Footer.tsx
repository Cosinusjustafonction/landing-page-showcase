
import {
  Twitter,
  Linkedin,
  Instagram,
  Mail,
  Phone,
  MapPin } from
'lucide-react';
export function Footer() {
  return (
    <footer className="bg-navy-950 border-t border-white/5 pt-20 pb-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-electric rounded-lg flex items-center justify-center">
                <span className="text-navy-900 font-bold text-xl">S</span>
              </div>
              <span className="text-2xl font-bold text-white">SourceFlow</span>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6">
              Modernizing global trade with technology-driven sourcing
              solutions. We bridge the gap between Chinese manufacturing and
              global businesses.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="text-gray-400 hover:text-electric transition-colors">

                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-electric transition-colors">

                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-electric transition-colors">

                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Services</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-electric transition-colors">

                  Product Sourcing
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-electric transition-colors">

                  Quality Inspection
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-electric transition-colors">

                  Logistics & Shipping
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-electric transition-colors">

                  Custom Packaging
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-electric transition-colors">

                  Supplier Verification
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Resources</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-electric transition-colors">

                  Sourcing Guide 2024
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-electric transition-colors">

                  Shipping Calculator
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-electric transition-colors">

                  Blog & Insights
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-electric transition-colors">

                  Case Studies
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-electric transition-colors">

                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400">
                <Mail className="w-5 h-5 text-electric mt-1 flex-shrink-0" />
                <span>hello@sourceflow.com</span>
              </li>
              <li className="flex items-start gap-3 text-gray-400">
                <Phone className="w-5 h-5 text-electric mt-1 flex-shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin className="w-5 h-5 text-electric mt-1 flex-shrink-0" />
                <span>
                  123 Trade Center Way,
                  <br />
                  Suite 400
                  <br />
                  Shenzhen, China
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2024 SourceFlow Agency. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>);

}