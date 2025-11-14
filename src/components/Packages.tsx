import { Rocket, Star, Crown, Check } from 'lucide-react';

const packages = [
  {
    name: 'Starter Package',
    icon: Rocket,
    price: 'Contact for Quote',
    features: [
      'Social Media Management (2 platforms)',
      '12 Custom Posts per Month',
      'Basic Content Calendar',
      'Monthly Performance Report',
      'Email Support',
      'Basic Audience Analysis',
    ],
    color: 'cyan',
    popular: false,
  },
  {
    name: 'Professional Package',
    icon: Star,
    price: 'Contact for Quote',
    features: [
      'Social Media Management (4 platforms)',
      '24 Custom Posts per Month',
      'Advanced Content Strategy',
      'Weekly Performance Reports',
      'Paid Ad Campaign Management (up to 2 campaigns)',
      'Email Marketing (2 campaigns/month)',
      'SEO Keyword Research',
      'Priority Support',
      'Competitor Analysis',
    ],
    color: 'purple',
    popular: true,
  },
  {
    name: 'Enterprise Package',
    icon: Crown,
    price: 'Contact for Quote',
    features: [
      'Social Media Management (All major platforms)',
      'Unlimited Custom Posts',
      'Comprehensive Marketing Strategy',
      'Real-time Analytics Dashboard',
      'Advanced Paid Ad Campaigns (unlimited)',
      'Email Marketing (unlimited)',
      'Complete SEO Optimization',
      'Video Content Creation (4/month)',
      'Influencer Collaboration Strategy',
      '24/7 Dedicated Support',
      'Monthly Strategy Consultation',
      'Competitor Intelligence Reports',
    ],
    color: 'pink',
    popular: false,
  },
];

export default function Packages() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="packages" className="py-24 bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-black to-gray-900 opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 mb-4 neon-text">
            Digital Marketing Packages
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Choose the Perfect Plan for Your Growth
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {packages.map((pkg, index) => {
            const Icon = pkg.icon;
            return (
              <div
                key={index}
                className={`relative bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border-2 transition-all duration-500 transform hover:-translate-y-4 hover:shadow-2xl ${
                  pkg.popular
                    ? `border-${pkg.color}-400 shadow-xl shadow-${pkg.color}-500/30 scale-105`
                    : `border-${pkg.color}-500/30 hover:border-${pkg.color}-400`
                } neon-card`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-white font-bold text-sm shadow-lg shadow-purple-500/50 animate-pulse">
                    Most Popular
                  </div>
                )}

                <div className={`absolute inset-0 bg-gradient-to-br from-${pkg.color}-500/10 to-transparent rounded-2xl`} />

                <div className="relative z-10">
                  <div className={`w-20 h-20 mb-6 rounded-2xl bg-gradient-to-br from-${pkg.color}-500 to-${pkg.color}-700 flex items-center justify-center shadow-lg shadow-${pkg.color}-500/50 mx-auto`}>
                    <Icon className="text-white" size={40} />
                  </div>

                  <h3 className={`text-2xl font-bold mb-2 text-center text-${pkg.color}-400`}>
                    {pkg.name}
                  </h3>

                  <div className="text-center mb-8">
                    <p className="text-3xl font-bold text-white">{pkg.price}</p>
                  </div>

                  <ul className="space-y-4 mb-8">
                    {pkg.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start text-gray-300">
                        <Check className={`text-${pkg.color}-400 mr-3 flex-shrink-0 mt-1`} size={20} />
                        <span className="leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={scrollToContact}
                    className={`w-full px-6 py-4 bg-gradient-to-r from-${pkg.color}-500 to-${pkg.color}-700 text-white rounded-xl font-semibold hover:shadow-2xl hover:shadow-${pkg.color}-500/50 transition-all duration-300 transform hover:scale-105 ${
                      pkg.popular ? 'neon-button' : ''
                    }`}
                  >
                    {pkg.popular ? 'Most Popular - Choose Plan' : pkg.name === 'Starter Package' ? 'Get Started' : 'Scale Your Business'}
                  </button>
                </div>

                <div className={`absolute -bottom-8 -right-8 w-40 h-40 bg-${pkg.color}-500 rounded-full filter blur-3xl opacity-20`} />
              </div>
            );
          })}
        </div>

        <p className="text-center text-gray-400 text-sm italic">
          All packages include monthly strategy meetings and can be customized to your specific needs.
        </p>
      </div>
    </section>
  );
}
