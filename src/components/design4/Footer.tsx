
export function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <span className="text-2xl font-bold text-navy-900 tracking-tight">
              Source<span className="text-[#0EA5E9]">Flow</span>
            </span>
            <p className="mt-4 text-gray-500 text-sm">
              Simplifying global trade for modern brands.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-navy-900 mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>
                <a href="#" className="hover:text-[#0EA5E9]">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#0EA5E9]">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#0EA5E9]">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-navy-900 mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>
                <a href="#" className="hover:text-[#0EA5E9]">
                  Sourcing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#0EA5E9]">
                  Quality Control
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#0EA5E9]">
                  Logistics
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-navy-900 mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>
                <a href="#" className="hover:text-[#0EA5E9]">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#0EA5E9]">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} SourceFlow. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            {/* Social icons placeholders */}
            <div className="w-5 h-5 bg-gray-200 rounded-full" />
            <div className="w-5 h-5 bg-gray-200 rounded-full" />
            <div className="w-5 h-5 bg-gray-200 rounded-full" />
          </div>
        </div>
      </div>
    </footer>);

}