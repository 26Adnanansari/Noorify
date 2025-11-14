import { Megaphone, Code, Search, Palette } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const services = [
  {
    icon: Megaphone,
    title: 'Digital Marketing',
    description:
      'Strategic digital marketing campaigns that drive results. From social media advertising to email marketing, we create data-driven strategies that amplify your brand reach and maximize ROI.',
    color: 'cyan',
  },
  {
    icon: Code,
    title: 'Website Development',
    description:
      'Custom-built, responsive websites that captivate and convert. We craft stunning, high-performance web solutions using modern technologies tailored to your business needs.',
    color: 'purple',
  },
  {
    icon: Search,
    title: 'SEO Optimization',
    description:
      'Dominate search rankings with our expert SEO services. We optimize your online presence to increase organic traffic, improve visibility, and boost your search engine performance.',
    color: 'green',
  },
  {
    icon: Palette,
    title: 'Social Media & Design',
    description:
      'Engaging content creation and social media management. We design eye-catching posts, manage your social presence, and build meaningful connections with your audience.',
    color: 'pink',
  },
];

export default function Services() {
  const [visibleCards, setVisibleCards] = useState<boolean[]>([false, false, false, false]);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            services.forEach((_, index) => {
              setTimeout(() => {
                setVisibleCards((prev) => {
                  const newState = [...prev];
                  newState[index] = true;
                  return newState;
                });
              }, index * 200);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="py-24 bg-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 mb-4 neon-text">
            Our Services
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Empowering Your Brand with Complete Digital Solutions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className={`group relative bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-${service.color}-500/30 hover:border-${service.color}-400 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-${service.color}-500/30 neon-card ${
                  visibleCards[index] ? 'animate-fade-in-up' : 'opacity-0'
                }`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br from-${service.color}-500/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className="relative z-10">
                  <div className={`w-16 h-16 mb-6 rounded-xl bg-gradient-to-br from-${service.color}-500 to-${service.color}-700 flex items-center justify-center shadow-lg shadow-${service.color}-500/50 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="text-white" size={32} />
                  </div>

                  <h3 className={`text-2xl font-bold mb-4 text-${service.color}-400 group-hover:text-${service.color}-300 transition-colors`}>
                    {service.title}
                  </h3>

                  <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                    {service.description}
                  </p>
                </div>

                <div className={`absolute top-0 right-0 w-32 h-32 bg-${service.color}-500 rounded-full filter blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 -z-10`} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
