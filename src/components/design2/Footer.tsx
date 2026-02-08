
import { Ship, Mail, Phone, MapPin } from 'lucide-react';
export function Footer() {
  return (
    <footer className="bg-[#0A1628] border-t border-gray-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="h-8 w-8 bg-[#0D9488] rounded-lg flex items-center justify-center">
                <Ship className="text-white h-5 w-5" />
              </div>
              <span className="text-white font-bold text-xl tracking-tight">
                SourceFlow
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Simplifying global trade for modern brands. We handle the sourcing
              so you can handle the selling.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-6">Services</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li>
                <a href="#" className="hover:text-[#0D9488] transition-colors">
                  Factory Sourcing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#0D9488] transition-colors">
                  Quality Control
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#0D9488] transition-colors">
                  Logistics & Shipping
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#0D9488] transition-colors">
                  Private Labeling
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-semibold mb-6">Resources</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li>
                <a href="#" className="hover:text-[#0D9488] transition-colors">
                  Case Studies
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#0D9488] transition-colors">
                  Sourcing Guide
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#0D9488] transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#0D9488] transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#0D9488]" />
                <span>hello@sourceflow.com</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#0D9488]" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#0D9488] mt-1" />
                <span>
                  123 Trade Avenue, Suite 400
                  <br />
                  San Francisco, CA 94105
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>
            &copy; {new Date().getFullYear()} SourceFlow Inc. All rights
            reserved.
          </p>
          <div className="flex gap-6">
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