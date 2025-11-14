import { Facebook, Twitter, Instagram, Linkedin, Youtube } from 'lucide-react';

export default function Footer() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-black border-t border-gray-800 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-cyan-500 rounded-full filter blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-purple-500 rounded-full filter blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 mb-4 neon-text">
              Noorify
            </h2>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Illuminating Digital Excellence. Transform your business with cutting-edge digital solutions
              powered by PakAiVerse.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center text-cyan-400 hover:bg-cyan-500/20 hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center text-cyan-400 hover:bg-cyan-500/20 hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center text-purple-400 hover:bg-purple-500/20 hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center text-cyan-400 hover:bg-cyan-500/20 hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center text-red-400 hover:bg-red-500/20 hover:shadow-lg hover:shadow-red-500/50 transition-all duration-300"
              >
                <Youtube size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">Quick Links</h3>
            <ul className="space-y-2">
              {['Services', 'Packages', 'About', 'Contact'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="text-gray-400 hover:text-cyan-400 transition-colors text-left"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">Contact Info</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="mailto:Pakaiverse@gmail.com" className="hover:text-cyan-400 transition-colors">
                  Pakaiverse@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+923368572228" className="hover:text-cyan-400 transition-colors">
                  +92 336 857 2228
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-500 text-sm text-center md:text-left">
              © 2024 Noorify by PakAiVerse. All rights reserved.
            </p>
            <p className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 font-semibold text-sm">
              Illuminating Digital Excellence
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
