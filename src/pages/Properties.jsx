import { motion } from 'framer-motion';
import { useState, useMemo, useEffect } from 'react';
import { Search, Filter, Grid, List, SlidersHorizontal } from 'lucide-react';
import PropertyCard from '../components/ui/PropertyCard';
import Button from '../components/ui/Button';
import { properties as defaultProperties } from '../data/properties';
import { getProperties, initializeData, saveToStorage, getFromStorage } from '../utils/localStorage';

const Properties = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    type: '',
    priceRange: '',
    bedrooms: '',
    status: ''
  });
  const [sortBy, setSortBy] = useState('price-asc');
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(true); // Show filters by default

  // Load saved preferences on mount
  useEffect(() => {
    const savedPreferences = getFromStorage('properties_preferences', {});
    if (savedPreferences.filters) {
      setFilters(savedPreferences.filters);
    }
    if (savedPreferences.sortBy) {
      setSortBy(savedPreferences.sortBy);
    }
    if (savedPreferences.viewMode) {
      setViewMode(savedPreferences.viewMode);
    }
    if (savedPreferences.showFilters !== undefined) {
      setShowFilters(savedPreferences.showFilters);
    }
  }, []);

  // Load properties from localStorage on component mount
  useEffect(() => {
    const loadProperties = async () => {
      setLoading(true);
      try {
        // Initialize localStorage with default data if empty
        initializeData({ properties: defaultProperties });
        
        // Simulate loading delay for better UX
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // Load properties from localStorage
        const storedProperties = getProperties(defaultProperties);
        setProperties(storedProperties);
      } catch (error) {
        console.error('Error loading properties:', error);
      } finally {
        setLoading(false);
      }
    };

    loadProperties();
  }, []);

  // Filter and sort properties
  const filteredProperties = useMemo(() => {
    let filtered = properties.filter(property => {
      const matchesSearch = property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           property.location.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesType = !filters.type || property.type === filters.type;
      const matchesStatus = !filters.status || property.status === filters.status;
      const matchesBedrooms = !filters.bedrooms || property.bedrooms.toString() === filters.bedrooms;
      
      let matchesPrice = true;
      if (filters.priceRange) {
        const [min, max] = filters.priceRange.split('-').map(Number);
        if (max) {
          matchesPrice = property.price >= min && property.price <= max;
        } else {
          matchesPrice = property.price >= min;
        }
      }

      return matchesSearch && matchesType && matchesStatus && matchesBedrooms && matchesPrice;
    });

    // Sort properties
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'bedrooms-asc':
          return a.bedrooms - b.bedrooms;
        case 'bedrooms-desc':
          return b.bedrooms - a.bedrooms;
        case 'area-asc':
          return a.area - b.area;
        case 'area-desc':
          return b.area - a.area;
        default:
          return 0;
      }
    });

    return filtered;
  }, [searchTerm, filters, sortBy]);

  const handleFilterChange = (key, value) => {
    const newFilters = {
      ...filters,
      [key]: value
    };
    setFilters(newFilters);
    
    // Save preferences
    savePreferences({ filters: newFilters });
  };

  // Save user preferences
  const savePreferences = (updates) => {
    const currentPreferences = getFromStorage('properties_preferences', {});
    const newPreferences = { ...currentPreferences, ...updates };
    saveToStorage('properties_preferences', newPreferences);
  };

  const clearFilters = () => {
    setFilters({
      type: '',
      priceRange: '',
      bedrooms: '',
      status: ''
    });
    setSearchTerm('');
  };

  // Check if any filters are active
  const hasActiveFilters = () => {
    return searchTerm || filters.type || filters.priceRange || filters.bedrooms || filters.status;
  };

  // Get active filters count
  const getActiveFiltersCount = () => {
    let count = 0;
    if (searchTerm) count++;
    if (filters.type) count++;
    if (filters.priceRange) count++;
    if (filters.bedrooms) count++;
    if (filters.status) count++;
    return count;
  };

  // Get unique property types from loaded properties
  const getAvailableTypes = () => {
    const types = [...new Set(properties.map(p => p.type))].sort();
    return types;
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              Properties
            </h1>
            <p className="text-gray-600 text-lg">
              Discover your perfect home from our extensive collection of premium properties
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filter Bar */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          {/* Search Bar */}
          <div className="flex flex-col lg:flex-row gap-4 mb-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search properties by title or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                  searchTerm ? 'border-primary-500 bg-primary-50' : 'border-gray-300'
                }`}
              />
            </div>
            <Button
              onClick={() => setShowFilters(!showFilters)}
              variant="outline"
              className={`flex items-center relative ${hasActiveFilters() ? 'border-primary-500 text-primary-600' : ''}`}
            >
              <SlidersHorizontal size={20} className="mr-2" />
              Filters
              {getActiveFiltersCount() > 0 && (
                <span className="ml-2 bg-primary-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {getActiveFiltersCount()}
                </span>
              )}
            </Button>
          </div>

          {/* Active Filters Tags */}
          {hasActiveFilters() && (
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="text-sm text-gray-600 mr-2">Active filters:</span>
              {searchTerm && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                  Search: "{searchTerm}"
                  <button
                    onClick={() => setSearchTerm('')}
                    className="ml-2 text-primary-600 hover:text-primary-800"
                  >
                    ×
                  </button>
                </span>
              )}
              {filters.type && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  Type: {filters.type}
                  <button
                    onClick={() => handleFilterChange('type', '')}
                    className="ml-2 text-blue-600 hover:text-blue-800"
                  >
                    ×
                  </button>
                </span>
              )}
              {filters.priceRange && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  Price: {filters.priceRange.includes('-') ? 
                    filters.priceRange.split('-').map(p => parseInt(p) >= 1000000 ? `${parseInt(p)/1000000}M` : `${parseInt(p)/1000}K`).join(' - ') + ' EGP' :
                    `${parseInt(filters.priceRange)/1000000}M+ EGP`
                  }
                  <button
                    onClick={() => handleFilterChange('priceRange', '')}
                    className="ml-2 text-green-600 hover:text-green-800"
                  >
                    ×
                  </button>
                </span>
              )}
              {filters.bedrooms && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                  Bedrooms: {filters.bedrooms}
                  <button
                    onClick={() => handleFilterChange('bedrooms', '')}
                    className="ml-2 text-purple-600 hover:text-purple-800"
                  >
                    ×
                  </button>
                </span>
              )}
              {filters.status && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                  Status: {filters.status}
                  <button
                    onClick={() => handleFilterChange('status', '')}
                    className="ml-2 text-yellow-600 hover:text-yellow-800"
                  >
                    ×
                  </button>
                </span>
              )}
              <button
                onClick={clearFilters}
                className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800 hover:bg-red-200"
              >
                Clear All
              </button>
            </div>
          )}

          {/* Filters */}
          {showFilters && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 pt-4 border-t border-gray-200 transition-all duration-300">
              <select
                value={filters.type}
                onChange={(e) => handleFilterChange('type', e.target.value)}
                className={`px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                  filters.type ? 'border-primary-500 bg-primary-50' : 'border-gray-300'
                }`}
              >
                <option value="">All Types ({properties.length})</option>
                {getAvailableTypes().map(type => {
                  const count = properties.filter(p => p.type === type).length;
                  return (
                    <option key={type} value={type}>
                      {type} ({count})
                    </option>
                  );
                })}
              </select>

              <select
                value={filters.priceRange}
                onChange={(e) => handleFilterChange('priceRange', e.target.value)}
                className={`px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                  filters.priceRange ? 'border-primary-500 bg-primary-50' : 'border-gray-300'
                }`}
              >
                <option value="">All Prices</option>
                <option value="0-500000">Up to 500K EGP</option>
                <option value="500000-2000000">500K - 2M EGP</option>
                <option value="2000000-5000000">2M - 5M EGP</option>
                <option value="5000000-10000000">5M - 10M EGP</option>
                <option value="10000000-99999999">10M+ EGP</option>
              </select>

              <select
                value={filters.bedrooms}
                onChange={(e) => handleFilterChange('bedrooms', e.target.value)}
                className={`px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                  filters.bedrooms ? 'border-primary-500 bg-primary-50' : 'border-gray-300'
                }`}
              >
                <option value="">Any Bedrooms</option>
                <option value="1">1 Bedroom</option>
                <option value="2">2 Bedrooms</option>
                <option value="3">3 Bedrooms</option>
                <option value="4">4+ Bedrooms</option>
              </select>

              <select
                value={filters.status}
                onChange={(e) => handleFilterChange('status', e.target.value)}
                className={`px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                  filters.status ? 'border-primary-500 bg-primary-50' : 'border-gray-300'
                }`}
              >
                <option value="">All Status</option>
                <option value="For Sale">For Sale ({properties.filter(p => p.status === 'For Sale').length})</option>
                <option value="For Rent">For Rent ({properties.filter(p => p.status === 'For Rent').length})</option>
              </select>

              <Button 
                onClick={clearFilters} 
                variant="outline" 
                size="sm"
                className={hasActiveFilters() ? 'border-red-300 text-red-600 hover:bg-red-50' : ''}
              >
                {hasActiveFilters() ? 'Clear All' : 'Reset'}
              </Button>
            </div>
          )}
        </div>

        {/* Results Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
          <p className="text-gray-600 mb-4 sm:mb-0">
            Showing {filteredProperties.length} of {properties.length} properties
          </p>
          
          <div className="flex items-center space-x-4">
            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                savePreferences({ sortBy: e.target.value });
              }}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="bedrooms-asc">Bedrooms: Low to High</option>
              <option value="bedrooms-desc">Bedrooms: High to Low</option>
              <option value="area-asc">Area: Small to Large</option>
              <option value="area-desc">Area: Large to Small</option>
            </select>

            {/* View Mode */}
            <div className="flex border border-gray-300 rounded-lg overflow-hidden">
              <button
                onClick={() => {
                  setViewMode('grid');
                  savePreferences({ viewMode: 'grid' });
                }}
                className={`p-2 ${viewMode === 'grid' ? 'bg-primary-600 text-white' : 'bg-white text-gray-600'}`}
              >
                <Grid size={20} />
              </button>
              <button
                onClick={() => {
                  setViewMode('list');
                  savePreferences({ viewMode: 'list' });
                }}
                className={`p-2 ${viewMode === 'list' ? 'bg-primary-600 text-white' : 'bg-white text-gray-600'}`}
              >
                <List size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden animate-pulse">
                <div className="h-48 bg-gray-200"></div>
                <div className="p-5">
                  <div className="h-6 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded mb-4"></div>
                  <div className="flex justify-between mb-4">
                    <div className="h-4 bg-gray-200 rounded w-16"></div>
                    <div className="h-4 bg-gray-200 rounded w-16"></div>
                    <div className="h-4 bg-gray-200 rounded w-16"></div>
                  </div>
                  <div className="h-10 bg-gray-200 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
            {/* Properties Grid */}
            <div className={`grid gap-6 ${
                viewMode === 'grid' 
                  ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
                  : 'grid-cols-1'
              }`}>
              {filteredProperties.map((property) => (
                <div key={property.id}>
                  <PropertyCard 
                    property={property} 
                    className={viewMode === 'list' ? 'flex flex-row' : ''}
                  />
                </div>
              ))}
            </div>

            {/* No Results */}
            {filteredProperties.length === 0 && (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <Filter size={64} className="mx-auto" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  No properties found
                </h3>
                <p className="text-gray-600 mb-4">
                  Try adjusting your search criteria or filters
                </p>
                <Button onClick={clearFilters} variant="outline">
                  Clear All Filters
                </Button>
              </div>
            )}
          </>
        )}


      </div>
    </div>
  );
};

export default Properties;