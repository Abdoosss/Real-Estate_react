import { motion } from 'framer-motion';
import { useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Building, 
  Users, 
  MessageSquare, 
  Plus,
  DollarSign,
  Home,
  Eye,
  Menu,
  X,
  Tag,
  Settings,
  BarChart3,
  Database
} from 'lucide-react';
import Button from '../components/ui/Button';
import { properties } from '../data/properties';
import PropertiesManagement from '../components/dashboard/PropertiesManagement';
import AgentsManagement from '../components/dashboard/AgentsManagement';
import MessagesManagement from '../components/dashboard/MessagesManagement';
import CategoriesManagement from '../components/dashboard/CategoriesManagement';
import SettingsManagement from '../components/dashboard/SettingsManagement';
import ReportsManagement from '../components/dashboard/ReportsManagement';
import DataManagement from '../components/dashboard/DataManagement';

const Dashboard = () => {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const sidebarItems = [
    { name: 'Overview', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Properties', path: '/dashboard/properties', icon: Building },
    { name: 'Categories', path: '/dashboard/categories', icon: Tag },
    { name: 'Agents', path: '/dashboard/agents', icon: Users },
    { name: 'Messages', path: '/dashboard/messages', icon: MessageSquare },
    { name: 'Reports', path: '/dashboard/reports', icon: BarChart3 },
    { name: 'Data', path: '/dashboard/data', icon: Database },
    { name: 'Settings', path: '/dashboard/settings', icon: Settings },
  ];

  const stats = [
    {
      title: 'Total Properties',
      value: properties.length,
      icon: Building,
      color: 'bg-blue-500',
      change: '+12%'
    },
    {
      title: 'Active Listings',
      value: properties.filter(p => p.status === 'For Sale').length,
      icon: Home,
      color: 'bg-green-500',
      change: '+8%'
    },
    {
      title: 'Total Views',
      value: '12.5K',
      icon: Eye,
      color: 'bg-purple-500',
      change: '+23%'
    },
    {
      title: 'Revenue',
      value: '$2.4M',
      icon: DollarSign,
      color: 'bg-yellow-500',
      change: '+15%'
    }
  ];

  const DashboardOverview = () => (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold text-navy-900">{stat.value}</p>
                  <p className="text-sm text-green-600">{stat.change} from last month</p>
                </div>
                <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                  <Icon size={24} className="text-white" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Recent Properties */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="bg-white rounded-lg shadow-sm border border-gray-200"
      >
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-navy-900">Recent Properties</h3>
            <Button size="sm">
              <Plus size={16} className="mr-2" />
              Add Property
            </Button>
          </div>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {properties.slice(0, 5).map((property) => (
              <div key={property.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div>
                    <h4 className="font-medium text-navy-900">{property.title}</h4>
                    <p className="text-sm text-gray-600">{property.location}</p>
                    <p className="text-sm font-medium text-primary-600">
                      ${property.price.toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    property.status === 'For Sale' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-blue-100 text-blue-800'
                  }`}>
                    {property.status}
                  </span>
                  <Button size="sm" variant="outline">Edit</Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      
      <div className="flex">
        {/* Sidebar */}
        <motion.div
          initial={{ x: -250 }}
          animate={{ x: 0 }}
          className={`${
            sidebarOpen ? 'w-64' : 'w-16'
          } bg-white shadow-sm border-r border-gray-200 min-h-screen transition-all duration-300 ${
            sidebarOpen ? 'fixed lg:relative' : 'hidden lg:block'
          } z-40`}
        >
          <div className="p-6">
            <h2 className={`font-bold text-navy-900 ${sidebarOpen ? 'text-xl' : 'text-sm'}`}>
              {sidebarOpen ? 'Dashboard' : 'DB'}
            </h2>
          </div>
          <nav className="px-4">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center px-4 py-3 mb-2 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-primary-50 text-primary-600'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <Icon size={20} />
                  {sidebarOpen && <span className="ml-3">{item.name}</span>}
                </Link>
              );
            })}
          </nav>
        </motion.div>

        {/* Main Content */}
        <div className="flex-1 p-4 lg:p-8">
          {/* Mobile Header */}
          <div className="lg:hidden flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-navy-900">Dashboard</h1>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          <div className="mb-8 hidden lg:block">
            <h1 className="text-3xl font-bold text-navy-900 mb-2">
              Dashboard Overview
            </h1>
            <p className="text-gray-600">
              Welcome back! Here's what's happening with your properties today.
            </p>
          </div>

          <Routes>
            <Route path="/" element={<DashboardOverview />} />
            <Route path="/properties" element={<PropertiesManagement />} />
            <Route path="/categories" element={<CategoriesManagement />} />
            <Route path="/agents" element={<AgentsManagement />} />
            <Route path="/messages" element={<MessagesManagement />} />
            <Route path="/reports" element={<ReportsManagement />} />
            <Route path="/data" element={<DataManagement />} />
            <Route path="/settings" element={<SettingsManagement />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;