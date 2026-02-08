
import { Twitter, Linkedin, Instagram } from 'lucide-react';
export function Footer() {
  return (
    <footer className="w-full bg-navy-dark py-16 px-6 md:px-12 lg:px-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1 md:col-span-1">
          <div className="text-white font-black tracking-[0.2em] text-lg uppercase mb-6">
            Sourceflow
          </div>
          <p className="text-gray-500 text-sm leading-relaxed">
            Premium sourcing agency connecting global brands with world-class
            Chinese manufacturing.
          </p>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Company</h4>
          <ul className="space-y-4 text-sm text-gray-500">
            <li>
              <a href="#" className="hover:text-teal transition-colors">
                About Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-teal transition-colors">
                Careers
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-teal transition-colors">
                Press
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Services</h4>
          <ul className="space-y-4 text-sm text-gray-500">
            <li>
              <a href="#" className="hover:text-teal transition-colors">
                Sourcing
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-teal transition-colors">
                Quality Control
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-teal transition-colors">
                Logistics
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Connect</h4>
          <div className="flex space-x-4">
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-navy-light flex items-center justify-center text-gray-400 hover:bg-teal hover:text-navy transition-all duration-300">

              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-navy-light flex items-center justify-center text-gray-400 hover:bg-teal hover:text-navy transition-all duration-300">

              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-navy-light flex items-center justify-center text-gray-400 hover:bg-teal hover:text-navy transition-all duration-300">

              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
        <p>&copy; 2024 Sourceflow Agency. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-gray-400">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-gray-400">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>);

}