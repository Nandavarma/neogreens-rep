export default function Footer() {
  return (
    <footer className="bg-[#7B2C3B] text-white py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2 text-center md:text-left">
            <h3 className="text-2xl font-serif font-semibold mb-4">
              NeoGreens
            </h3>
            <p className="text-[#ff91a5] max-w-md mx-auto md:mx-0">
              Delivering 60+ nutrients in one scoop. Gentle, everyday support
              you can feel.
            </p>
          </div>

          <div className="text-center md:text-left">
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-white/70">
              <li>
                <a
                  href="#about"
                  className="hover:text-white/70 transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-white/70 transition-colors"
                >
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white/70 transition-colors">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          <div className="text-center md:text-left">
            <h4 className="font-semibold mb-4">Connect</h4>
            <ul className="space-y-2 text-white/70">
              <li>
                <a href="#" className="hover:text-white/70 transition-colors">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white/70 transition-colors">
                  Facebook
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white/70 transition-colors">
                  Twitter
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 pt-6 text-center text-[#ff91a5] text-md">
          <p>&copy; 2025 NeoGreens. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
