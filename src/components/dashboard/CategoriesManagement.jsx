import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Search,
  X,
  Save,
  Tag
} from 'lucide-react';
import Button from '../ui/Button';
import { 
  getCategories, 
  addCategory, 
  updateCategory, 
  deleteCategory,
  initializeData 
} from '../../utils/localStorage';

const CategoriesManagement = () => {
  const defaultCategories = [
    { id: 1, name: 'Villa', description: 'Luxury villas and standalone houses', count: 15, active: true },
    { id: 2, name: 'Apartment', description: 'Modern apartments and flats', count: 28, active: true },
    { id: 3, name: 'House', description: 'Family houses and townhouses', count: 12, active: true },
    { id: 4, name: 'Penthouse', description: 'Luxury penthouses with premium views', count: 8, active: true },
    { id: 5, name: 'Studio', description: 'Compact studio apartments', count: 6, active: true },
    { id: 6, name: 'Condo', description: 'Condominiums with shared amenities', count: 4, active: true },
  ];
  
  const [categories, setCategories] = useState([]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Form state for add/edit
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    active: true
  });

  // Initialize data from localStorage on component mount
  useEffect(() => {
    // Initialize localStorage with default data if empty
    initializeData({ categories: defaultCategories });
    
    // Load categories from localStorage
    const storedCategories = getCategories(defaultCategories);
    setCategories(storedCategories);
  }, []);

  // Filter categories based on search
  const filteredCategories = categories.filter(category =>
    category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    category.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      active: true
    });
  };

  // Add new category
  const handleAddCategory = (e) => {
    e.preventDefault();
    
    // Add to localStorage and get the new category with ID
    const newCategory = addCategory(formData);
    
    // Update local state
    setCategories(prev => [...prev, newCategory]);
    setShowAddModal(false);
    resetForm();
    
    // Show success message
    alert('Category added successfully!');
  };

  // Edit category
  const handleEditCategory = (category) => {
    setSelectedCategory(category);
    setFormData({
      name: category.name,
      description: category.description,
      active: category.active
    });
    setShowEditModal(true);
  };

  // Update category
  const handleUpdateCategory = (e) => {
    e.preventDefault();
    
    // Update in localStorage
    const updatedCategory = updateCategory(selectedCategory.id, formData);
    
    if (updatedCategory) {
      // Update local state
      setCategories(prev => 
        prev.map(c => c.id === selectedCategory.id ? updatedCategory : c)
      );
      setShowEditModal(false);
      resetForm();
      setSelectedCategory(null);
      
      // Show success message
      alert('Category updated successfully!');
    } else {
      alert('Error updating category!');
    }
  };

  // Delete category
  const handleDeleteCategory = (id) => {
    const category = categories.find(c => c.id === id);
    if (category.count > 0) {
      alert(`Cannot delete category "${category.name}" because it has ${category.count} properties assigned to it.`);
      return;
    }
    
    if (window.confirm('Are you sure you want to delete this category?')) {
      // Delete from localStorage
      const updatedCategories = deleteCategory(id);
      
      // Update local state
      setCategories(updatedCategories);
      
      // Show success message
      alert('Category deleted successfully!');
    }
  };

  // Toggle category status
  const toggleCategoryStatus = (id) => {
    const category = categories.find(c => c.id === id);
    if (category) {
      // Update in localStorage
      const updatedCategory = updateCategory(id, { active: !category.active });
      
      if (updatedCategory) {
        // Update local state
        setCategories(prev => 
          prev.map(c => 
            c.id === id ? updatedCategory : c
          )
        );
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Categories Management</h1>
          <p className="text-gray-600">Manage property categories and types</p>
        </div>
        <Button onClick={() => setShowAddModal(true)} className="flex items-center">
          <Plus size={20} className="mr-2" />
          Add Category
        </Button>
      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search categories..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCategories.map((category) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center mr-3">
                  <Tag className="text-primary-600" size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-navy-900">{category.name}</h3>
                  <p className="text-sm text-gray-500">{category.count} properties</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => toggleCategoryStatus(category.id)}
                  className={`w-8 h-4 rounded-full transition-colors ${
                    category.active ? 'bg-green-500' : 'bg-gray-300'
                  }`}
                >
                  <div className={`w-3 h-3 bg-white rounded-full transition-transform ${
                    category.active ? 'translate-x-4' : 'translate-x-0.5'
                  }`} />
                </button>
              </div>
            </div>
            
            <p className="text-gray-600 text-sm mb-4">{category.description}</p>
            
            <div className="flex justify-between items-center">
              <span className={`px-2 py-1 text-xs rounded-full ${
                category.active 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-gray-100 text-gray-800'
              }`}>
                {category.active ? 'Active' : 'Inactive'}
              </span>
              
              <div className="flex space-x-2">
                <button
                  onClick={() => handleEditCategory(category)}
                  className="text-indigo-600 hover:text-indigo-900 p-1"
                >
                  <Edit size={16} />
                </button>
                <button
                  onClick={() => handleDeleteCategory(category.id)}
                  className="text-red-600 hover:text-red-900 p-1"
                  disabled={category.count > 0}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Add Category Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-navy-900">Add New Category</h2>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleAddCategory} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Category Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="e.g., Villa, Apartment"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description *
                </label>
                <textarea
                  name="description"
                  required
                  rows={3}
                  value={formData.description}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                  placeholder="Brief description of this category"
                />
              </div>
              
              <div className="flex items-center">
                <input
                  type="checkbox"
                  name="active"
                  id="active"
                  checked={formData.active}
                  onChange={handleInputChange}
                  className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                />
                <label htmlFor="active" className="ml-2 text-sm text-gray-700">
                  Active (visible in filters)
                </label>
              </div>
              
              <div className="flex justify-end space-x-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowAddModal(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" className="flex items-center">
                  <Save size={16} className="mr-2" />
                  Add Category
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Category Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-navy-900">Edit Category</h2>
              <button
                onClick={() => setShowEditModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleUpdateCategory} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Category Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description *
                </label>
                <textarea
                  name="description"
                  required
                  rows={3}
                  value={formData.description}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                />
              </div>
              
              <div className="flex items-center">
                <input
                  type="checkbox"
                  name="active"
                  id="editActive"
                  checked={formData.active}
                  onChange={handleInputChange}
                  className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                />
                <label htmlFor="editActive" className="ml-2 text-sm text-gray-700">
                  Active (visible in filters)
                </label>
              </div>
              
              <div className="flex justify-end space-x-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowEditModal(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" className="flex items-center">
                  <Save size={16} className="mr-2" />
                  Update Category
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoriesManagement;