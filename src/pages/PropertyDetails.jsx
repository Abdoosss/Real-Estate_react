import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  MapPin, 
  Bed, 
  Bath, 
  Square, 
  Heart, 
  Share2,
  Phone,
  Mail,
  Calendar
} from 'lucide-react';
import Button from '../components/ui/Button';
import ImageGallery from '../components/ui/ImageGallery';
import { properties as defaultProperties, agents as defaultAgents } from '../data/properties';
import { getProperties, getAgents, initializeData } from '../utils/localStorage';

const PropertyDetails = () => {
  const { id } = useParams();
  const [properties, setProperties] = useState([]);
  const [agents, setAgents] = useState([]);
  const [property, setProperty] = useState(null);
  const [agent, setAgent] = useState(null);

  // Load data from localStorage
  useEffect(() => {
    // Initialize localStorage with default data if empty
    initializeData({ 
      properties: defaultProperties,
      agents: defaultAgents 
    });
    
    // Load data from localStorage
    const storedProperties = getProperties(defaultProperties);
    const storedAgents = getAgents(defaultAgents);
    
    setProperties(storedProperties);
    setAgents(storedAgents);
    
    // Find the specific property and agent
    const foundProperty = storedProperties.find(p => p.id === parseInt(id));
    setProperty(foundProperty);
    setAgent(storedAgents[0]); // For demo, using first agent
  }, [id]);


  
  const [isFavorite, setIsFavorite] = useState(false);
  const [showContactForm, setShowContactForm] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: `I'm interested in ${property?.title}`
  });

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Property Not Found</h2>
          <Link to="/properties">
            <Button>Back to Properties</Button>
          </Link>
        </div>
      </div>
    );
  }

  const formatPrice = (price) => {
    // If price is over 1 million, assume it's in EGP, otherwise USD
    if (price > 1000000) {
      // Format with full number for property details page
      const formattedPrice = new Intl.NumberFormat('en-US', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(price);
      return `${formattedPrice} EGP`;
    } else {
      const formattedPrice = new Intl.NumberFormat('en-US', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(price);
      return `${formattedPrice} EGP`;
    }
  };



  const handleContactSubmit = (e) => {
    e.preventDefault();
    console.log('Contact form submitted:', contactForm);
    setShowContactForm(false);
  };



  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <Link to="/properties">
          <Button variant="ghost" className="flex items-center">
            <ArrowLeft size={20} className="mr-2" />
            Back to Properties
          </Button>
        </Link>
      </div>

      {/* Enhanced Image Gallery */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <ImageGallery
          images={property.gallery || [property.image]}
          title={property.title}
          className="h-96 md:h-[500px]"
          showThumbnails={true}
          showFullscreenButton={true}
          showGridToggle={true}
          autoPlay={false}
        />
        
        {/* Additional Action Buttons */}
        <div className="flex justify-center space-x-4 mt-4">
          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className={`flex items-center px-4 py-2 rounded-lg border transition-colors ${
              isFavorite 
                ? 'bg-red-50 border-red-200 text-red-700' 
                : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
            }`}
          >
            <Heart 
              size={20} 
              className={`mr-2 ${isFavorite ? 'fill-current' : ''}`} 
            />
            {isFavorite ? 'Saved' : 'Save Property'}
          </button>
          <button className="flex items-center px-4 py-2 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors">
            <Share2 size={20} className="mr-2" />
            Share Property
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Property Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <div className="flex items-center justify-between mb-4">
                <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                  property.status === 'For Sale' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-blue-100 text-blue-800'
                }`}>
                  {property.status}
                </span>
                {property.featured && (
                  <span className="px-3 py-1 text-sm font-medium bg-primary-100 text-primary-800 rounded-full">
                    Featured
                  </span>
                )}
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
                {property.title}
              </h1>
              
              <div className="flex items-center text-gray-600 mb-6">
                <MapPin size={20} className="mr-2" />
                <span className="text-lg">{property.location}</span>
              </div>
              
              <div className="text-4xl font-bold text-primary-600 mb-6">
                {formatPrice(property.price)}
              </div>

              {/* Property Stats */}
              <div className="grid grid-cols-3 gap-6 p-6 bg-gray-50 rounded-lg">
                <div className="text-center">
                  <Bed size={24} className="mx-auto text-gray-600 mb-2" />
                  <div className="text-2xl font-bold text-navy-900">{property.bedrooms}</div>
                  <div className="text-sm text-gray-600">Bedrooms</div>
                </div>
                <div className="text-center">
                  <Bath size={24} className="mx-auto text-gray-600 mb-2" />
                  <div className="text-2xl font-bold text-navy-900">{property.bathrooms}</div>
                  <div className="text-sm text-gray-600">Bathrooms</div>
                </div>
                <div className="text-center">
                  <Square size={24} className="mx-auto text-gray-600 mb-2" />
                  <div className="text-2xl font-bold text-navy-900">{property.area}</div>
                  <div className="text-sm text-gray-600">Sq Ft</div>
                </div>
              </div>
            </motion.div>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-8"
            >
              <h2 className="text-2xl font-bold text-navy-900 mb-4">Description</h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                {property.description}
              </p>
            </motion.div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-8"
            >
              <h2 className="text-2xl font-bold text-navy-900 mb-4">Features</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {property.features.map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <div className="w-2 h-2 bg-primary-600 rounded-full mr-3"></div>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Agent Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white border border-gray-200 rounded-lg p-6 mb-6 sticky top-24"
            >
              <h3 className="text-xl font-bold text-navy-900 mb-4">Contact Agent</h3>
              
              <div className="flex items-center mb-4">
                <img
                  src={agent.image}
                  alt={agent.name}
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-semibold text-navy-900">{agent.name}</h4>
                  <p className="text-gray-600 text-sm">{agent.role}</p>
                  <div className="flex items-center mt-1">
                    <span className="text-yellow-400 text-sm">★</span>
                    <span className="text-sm text-gray-600 ml-1">{agent.rating}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center text-gray-600">
                  <Phone size={16} className="mr-2" />
                  <span className="text-sm">{agent.phone}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Mail size={16} className="mr-2" />
                  <span className="text-sm">{agent.email}</span>
                </div>
              </div>

              <div className="space-y-3">
                <Button className="w-full" onClick={() => setShowContactForm(true)}>
                  <Mail size={16} className="mr-2" />
                  Send Message
                </Button>
                <Button variant="outline" className="w-full">
                  <Phone size={16} className="mr-2" />
                  Call Now
                </Button>
                <Button variant="outline" className="w-full">
                  <Calendar size={16} className="mr-2" />
                  Schedule Tour
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>



      {/* Contact Form Modal */}
      {showContactForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg p-6 w-full max-w-md"
          >
            <h3 className="text-xl font-bold text-navy-900 mb-4">Contact Agent</h3>
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                value={contactForm.name}
                onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                required
              />
              <input
                type="email"
                placeholder="Your Email"
                value={contactForm.email}
                onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                required
              />
              <input
                type="tel"
                placeholder="Your Phone"
                value={contactForm.phone}
                onChange={(e) => setContactForm({...contactForm, phone: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <textarea
                placeholder="Message"
                rows={4}
                value={contactForm.message}
                onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                required
              />
              <div className="flex space-x-3">
                <Button type="submit" className="flex-1">Send Message</Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setShowContactForm(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default PropertyDetails;