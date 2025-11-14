import { useEffect, useRef, useState } from 'react';
import { CheckCircle, Users, HeadphonesIcon, Award } from 'lucide-react';

const stats = [
  {
    icon: CheckCircle,
    number: 100,
    suffix: '+',
    label: 'Projects Completed',
    description: 'Proven track record of successful digital transformations',
    color: 'cyan',
  },
  {
    icon: Users,
    number: 95,
    suffix: '%',
    label: 'Client Satisfaction',
    description: 'Delivering excellence that exceeds expectations',
    color: 'purple',
  },
  {
    icon: HeadphonesIcon,
    number: 24,
    suffix: '/7',
    label: 'Support Available',
    description: 'Always here when you need us',
    color: 'green',
  },
  {
    icon: Award,
    number: 10,
    suffix: '+',
    label: 'Years Experience',
    description: 'Certified professionals with years of industry expertise',
    color: 'pink',
  },
];

export default function WhyChoose() {
  const [counts, setCounts] = useState<number[]>([0, 0, 0, 0]);
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            stats.forEach((stat, index) => {
              let currentCount = 0;
              const increment = stat.number / 50;
              const timer = setInterval(() => {
                currentCount += increment;
                if (currentCount >= stat.number) {
                  currentCount = stat.number;
                  clearInterval(timer);
                }
                setCounts((prev) => {
                  const newCounts = [...prev];
                  newCounts[index] = Math.floor(currentCount);
                  return newCounts;
                });
              }, 30);
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section ref={sectionRef} className="py-24 bg-gradient-to-b from-gray-900 via-black to-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500 rounded-full filter blur-3xl opacity-20 animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 mb-4 neon-text">
            Why Businesses Trust Noorify
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className={`group relative bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-${stat.color}-500/30 hover:border-${stat.color}-400 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-${stat.color}-500/30 text-center neon-card`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br from-${stat.color}-500/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className="relative z-10">
                  <div className={`w-16 h-16 mb-4 rounded-xl bg-gradient-to-br from-${stat.color}-500 to-${stat.color}-700 flex items-center justify-center shadow-lg shadow-${stat.color}-500/50 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="text-white" size={32} />
                  </div>

                  <div className={`text-5xl font-bold mb-2 text-${stat.color}-400`}>
                    {counts[index]}
                    {stat.suffix}
                  </div>

                  <h3 className="text-xl font-bold mb-3 text-white">{stat.label}</h3>

                  <p className="text-gray-400 text-sm leading-relaxed">{stat.description}</p>
                </div>

                <div className={`absolute -bottom-4 -right-4 w-24 h-24 bg-${stat.color}-500 rounded-full filter blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 -z-10`} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
