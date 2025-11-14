import { Sparkles } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-black relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-purple-600 rounded-full filter blur-3xl opacity-10 animate-pulse" />
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-cyan-600 rounded-full filter blur-3xl opacity-10 animate-pulse" style={{ animationDelay: '1.5s' }} />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-gray-900/50 backdrop-blur-sm rounded-3xl p-12 border border-purple-500/30 hover:border-purple-400/50 transition-all duration-500 neon-card">
          <div className="flex items-center justify-center mb-8">
            <Sparkles className="text-purple-400 mr-4" size={48} />
            <h2 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 neon-text">
              Developed by PakAiVerse
            </h2>
          </div>

          <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
            <p>
              Noorify is proudly powered by{' '}
              <span className="text-purple-400 font-semibold">PakAiVerse</span>, led by{' '}
              <span className="text-cyan-400 font-semibold">Adnan Ansari</span>. We are passionate
              innovators dedicated to crafting digital solutions that illuminate your path to success.
            </p>

            <p>
              Our mission is to blend creativity with technology, delivering services that not only meet
              but exceed your digital aspirations. Every project we undertake is a testament to our
              commitment to excellence, innovation, and the transformative power of digital solutions.
            </p>

            <p className="text-xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 text-center mt-8">
              Let us illuminate your journey to digital excellence
            </p>
          </div>

          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500 rounded-full filter blur-3xl opacity-10 -z-10" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500 rounded-full filter blur-3xl opacity-10 -z-10" />
        </div>
      </div>
    </section>
  );
}
