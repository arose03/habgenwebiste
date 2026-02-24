const footerLinks = {
  Platform: ['Property Insurance', 'General Liability', 'Analytics', 'IoT Monitoring'],
  Company: ['About', 'Careers', 'Contact', 'Press'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Licenses'],
};

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-white">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div>
            <span className="text-[17px] font-extrabold tracking-tight text-gray-900 block mb-4">
              HABGEN
            </span>
            <p className="text-sm text-gray-400 leading-relaxed">
              Next-generation habitational insurance infrastructure.
            </p>
          </div>

          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-[13px] font-semibold text-gray-900 mb-4">
                {heading}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-[13px] text-gray-400 hover:text-gray-700 transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[12px] text-gray-300">
            &copy; 2025 HABGEN. All rights reserved.
          </p>
          <p className="text-[12px] text-gray-300">
            Backed by Accelerant Insurance
          </p>
        </div>
      </div>
    </footer>
  );
}
