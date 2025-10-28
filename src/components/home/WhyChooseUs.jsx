import { motion } from 'framer-motion';
import { Shield, CheckCircle, Clock, Headphones, Award, Users } from 'lucide-react';

const WhyChooseUs = () => {
  const features = [
    {
      icon: Shield,
      title: 'Trusted Agents',
      description: 'Our certified real estate professionals have years of experience and a proven track record of success.',
      color: 'text-blue-600'
    },
    {
      icon: CheckCircle,
      title: 'Verified Listings',
      description: 'All properties are thoroughly verified and inspected to ensure accuracy and quality standards.',
      color: 'text-green-600'
    },
    {
      icon: Clock,
      title: 'Easy Process',
      description: 'Streamlined buying and selling process with digital tools to make your experience smooth and efficient.',
      color: 'text-purple-600'
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Round-the-clock customer support to assist you at every step of your real estate journey.',
      color: 'text-orange-600'
    },
    {
      icon: Award,
      title: 'Award Winning',
      description: 'Recognized as the leading real estate company with multiple industry awards and certifications.',
      color: 'text-yellow-600'
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Dedicated team of market analysts, legal experts, and customer service professionals.',
      color: 'text-indigo-600'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 mb-4">
            Why Choose Elite Homes?
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We're committed to providing exceptional real estate services that exceed your expectations. 
            Here's what sets us apart from the competition.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:-translate-y-1"
              >
                <div className="flex items-center justify-center w-16 h-16 bg-gray-50 rounded-xl mb-6">
                  <Icon size={32} className={feature.color} />
                </div>
                <h3 className="text-xl font-semibold text-navy-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className="mt-16 bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 md:p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">
                500+
              </div>
              <p className="text-primary-100">Properties Sold</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">
                15+
              </div>
              <p className="text-primary-100">Years Experience</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">
                1000+
              </div>
              <p className="text-primary-100">Happy Clients</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">
                50+
              </div>
              <p className="text-primary-100">Expert Agents</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;