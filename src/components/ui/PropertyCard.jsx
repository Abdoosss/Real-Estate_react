import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

// Helper function to detect Arabic text and return appropriate classes
const getArabicClasses = (text) => {
  const arabicRegex = /[\u0600-\u06FF]/;
  return arabicRegex.test(text) ? 'arabic-text' : '';
};
import { MapPin, Bed, Bath, Square, Heart } from 'lucide-react';
import { useState } from 'react';
import Button from './Button';

const PropertyCard = ({ property, className = '' }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const formatPrice = (price) => {
    // If price is over 1 million, assume it's in EGP, otherwise USD
    if (price > 1000000) {
      // Format large numbers with K/M suffix for better readability
      let formattedPrice;
      if (price >= 1000000) {
        formattedPrice = (price / 1000000).toFixed(1).replace('.0', '') + 'M';
      } else if (price >= 1000) {
        formattedPrice = (price / 1000).toFixed(0) + 'K';
      } else {
        formattedPrice = price.toLocaleString('en-US');
      }
      return `${formattedPrice} EGP`;
    } else {
      const formattedPrice = new Intl.NumberFormat('en-US', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(price);
      return `${formattedPrice} EGP`;
    }
  };

  // Handle image loading error
  const handleImageError = () => {
    setImageError(true);
    setImageLoaded(true);
  };

  // Get image source with fallback
  const getImageSrc = () => {
    if (imageError) {
      return 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
    }
    return property.image || property.gallery?.[0] || 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className={`bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 ${className}`}
    >
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={getImageSrc()}
          alt={property.title}
          className={`w-full h-full object-cover transition-opacity duration-300 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImageLoaded(true)}
          onError={handleImageError}
        />
        
        {/* Loading Placeholder */}
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center">
            <div className="w-12 h-12 border-4 border-gray-300 border-t-primary-500 rounded-full animate-spin"></div>
          </div>
        )}

        {/* Multiple Images Indicator */}
        {property.gallery && property.gallery.length > 1 && (
          <div className="absolute bottom-3 right-3 bg-black/70 text-white px-2 py-1 rounded text-xs">
            +{property.gallery.length - 1} more
          </div>
        )}
        
        {/* Status Badge */}
        <div className="absolute top-3 left-3">
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${
            property.status === 'For Sale' 
              ? 'bg-green-100 text-green-800' 
              : 'bg-blue-100 text-blue-800'
          }`}>
            {property.status}
          </span>
        </div>

        {/* Favorite Button */}
        <button
          onClick={() => setIsFavorite(!isFavorite)}
          className="absolute top-3 right-3 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors"
        >
          <Heart 
            size={16} 
            className={`${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} 
          />
        </button>

        {/* Featured Badge */}
        {property.featured && (
          <div className="absolute bottom-3 left-3">
            <span className="px-2 py-1 text-xs font-medium bg-primary-600 text-white rounded-full">
              Featured
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Price */}
        <div className="mb-2">
          <span className="text-2xl font-bold text-navy-900">
            {formatPrice(property.price)}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-semibold text-navy-900 mb-2 line-clamp-1">
          {property.title}
        </h3>

        {/* Location */}
        <div className="flex items-center text-gray-600 mb-4">
          <MapPin size={16} className="mr-1" />
          <span className={`text-sm ${getArabicClasses(property.location)}`}>{property.location}</span>
        </div>

        {/* Property Details */}
        <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
          <div className="flex items-center">
            <Bed size={16} className="mr-1" />
            <span>{property.bedrooms} Beds</span>
          </div>
          <div className="flex items-center">
            <Bath size={16} className="mr-1" />
            <span>{property.bathrooms} Baths</span>
          </div>
          <div className="flex items-center">
            <Square size={16} className="mr-1" />
            <span>{property.area} sqft</span>
          </div>
        </div>

        {/* Action Button */}
        <Link to={`/properties/${property.id}`} className="block">
          <Button variant="primary" className="w-full">
            View Details
          </Button>
        </Link>
      </div>
    </motion.div>
  );
};

export default PropertyCard;