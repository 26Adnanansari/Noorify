import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';

const slides = [
  {
    title: 'Digital Marketing Excellence',
    subtitle: 'Data-driven strategies that amplify your brand',
    gradient: 'from-cyan-600 via-blue-600 to-purple-600',
  },
  {
    title: 'Modern Web Development',
    subtitle: 'Crafting stunning digital experiences',
    gradient: 'from-purple-600 via-pink-600 to-red-600',
  },
  {
    title: 'SEO Optimization',
    subtitle: 'Dominate search rankings and increase visibility',
    gradient: 'from-green-600 via-teal-600 to-cyan-600',
  },
  {
    title: 'Social Media Mastery',
    subtitle: 'Building meaningful connections with your audience',
    gradient: 'from-pink-600 via-purple-600 to-indigo-600',
  },
  {
    title: 'Creative Design Solutions',
    subtitle: 'Visual storytelling that captivates and converts',
    gradient: 'from-yellow-600 via-orange-600 to-red-600',
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
      setIsTyping(false);
      setTimeout(() => setIsTyping(true), 100);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const scrollToServices = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-gradient-to-br ${slide.gradient} opacity-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-20' : ''
            }`}
          />
        ))}
      </div>

      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzIxMjEyMSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-30" />

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="animate-fade-in">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 neon-text">
            Illuminate Your Digital Presence with Noorify
          </h1>
          <div className="h-20 mb-8">
            <p
              className={`text-xl sm:text-2xl lg:text-3xl text-gray-300 typing-animation ${
                isTyping ? 'typing' : ''
              }`}
            >
              {slides[currentSlide].subtitle}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-12">
            <button
              onClick={scrollToServices}
              className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 text-white rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 neon-button transform hover:scale-105"
            >
              Explore Services
            </button>
            <button
              onClick={() => document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 border-2 border-cyan-400 text-cyan-400 rounded-full font-semibold text-lg hover:bg-cyan-400/10 hover:shadow-lg hover:shadow-cyan-400/50 transition-all duration-300 transform hover:scale-105"
            >
              View Packages
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-32 left-0 right-0 flex justify-center gap-2 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'bg-cyan-400 w-8 shadow-lg shadow-cyan-400/50'
                : 'bg-gray-600 hover:bg-gray-400'
            }`}
          />
        ))}
      </div>

      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-gray-800/50 text-cyan-400 hover:bg-gray-800 hover:shadow-lg hover:shadow-cyan-400/50 transition-all duration-300 backdrop-blur-sm"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-gray-800/50 text-cyan-400 hover:bg-gray-800 hover:shadow-lg hover:shadow-cyan-400/50 transition-all duration-300 backdrop-blur-sm"
      >
        <ChevronRight size={24} />
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <button onClick={scrollToServices} className="text-cyan-400 hover:text-cyan-300 transition-colors">
          <ChevronDown size={40} className="animate-pulse" />
        </button>
      </div>
    </section>
  );
}
