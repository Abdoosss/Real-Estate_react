import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users,
  Building,
  DollarSign,
  Eye,
  Download,
  Calendar,
  Filter
} from 'lucide-react';
import Button from '../ui/Button';

const ReportsManagement = () => {
  const [dateRange, setDateRange] = useState('30');
  const [reportType, setReportType] = useState('overview');

  // Sample data - في التطبيق الحقيقي هيجي من API
  const stats = {
    totalProperties: 73,
    totalViews: 12547,
    totalInquiries: 234,
    totalRevenue: 2400000,
    newProperties: 8,
    soldProperties: 12,
    rentedProperties: 6,
    activeAgents: 15
  };

  const chartData = [
    { month: 'Jan', properties: 65, views: 8500, inquiries: 180 },
    { month: 'Feb', properties: 68, views: 9200, inquiries: 195 },
    { month: 'Mar', properties: 71, views: 10800, inquiries: 220 },
    { month: 'Apr', properties: 73, views: 12547, inquiries: 234 }
  ];

  const topProperties = [
    { id: 1, title: 'Luxury Villa in Downtown', views: 1250, inquiries: 45, type: 'Villa' },
    { id: 2, title: 'Modern Apartment', views: 980, inquiries: 32, type: 'Apartment' },
    { id: 3, title: 'Family House with Garden', views: 875, inquiries: 28, type: 'House' },
    { id: 4, title: 'Penthouse Suite', views: 720, inquiries: 22, type: 'Penthouse' },
    { id: 5, title: 'Cozy Studio Apartment', views: 650, inquiries: 18, type: 'Studio' }
  ];

  const agentPerformance = [
    { id: 1, name: 'David Thompson', properties: 15, sales: 8, revenue: 850000 },
    { id: 2, name: 'Lisa Anderson', properties: 12, sales: 6, revenue: 720000 },
    { id: 3, name: 'James Wilson', properties: 18, sales: 10, revenue: 950000 },
    { id: 4, name: 'Sarah Johnson', properties: 10, sales: 4, revenue: 480000 },
    { id: 5, name: 'Michael Chen', properties: 14, sales: 7, revenue: 680000 }
  ];

  const formatCurrency = (amount) => {
    if (amount >= 1000000) {
      return `${(amount / 1000000).toFixed(1)}M EGP`;
    } else if (amount >= 1000) {
      return `${(amount / 1000).toFixed(0)}K EGP`;
    }
    return `${amount.toLocaleString()} EGP`;
  };

  const exportReport = () => {
    // في التطبيق الحقيقي هيتم تصدير البيانات
    alert('Report exported successfully!');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Reports & Analytics</h1>
          <p className="text-gray-600">Track your business performance and insights</p>
        </div>
        <div className="flex space-x-3">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="7">Last 7 days</option>
            <option value="30">Last 30 days</option>
            <option value="90">Last 3 months</option>
            <option value="365">Last year</option>
          </select>
          <Button onClick={exportReport} className="flex items-center">
            <Download size={20} className="mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Properties</p>
              <p className="text-2xl font-bold text-navy-900">{stats.totalProperties}</p>
              <p className="text-sm text-green-600 flex items-center">
                <TrendingUp size={14} className="mr-1" />
                +{stats.newProperties} this month
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Building className="text-blue-600" size={24} />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Views</p>
              <p className="text-2xl font-bold text-navy-900">{stats.totalViews.toLocaleString()}</p>
              <p className="text-sm text-green-600 flex items-center">
                <TrendingUp size={14} className="mr-1" />
                +23% from last month
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Eye className="text-purple-600" size={24} />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Inquiries</p>
              <p className="text-2xl font-bold text-navy-900">{stats.totalInquiries}</p>
              <p className="text-sm text-green-600 flex items-center">
                <TrendingUp size={14} className="mr-1" />
                +15% from last month
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Users className="text-green-600" size={24} />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Revenue</p>
              <p className="text-2xl font-bold text-navy-900">{formatCurrency(stats.totalRevenue)}</p>
              <p className="text-sm text-green-600 flex items-center">
                <TrendingUp size={14} className="mr-1" />
                +18% from last month
              </p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <DollarSign className="text-yellow-600" size={24} />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Properties Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-navy-900">Properties Overview</h3>
            <BarChart3 className="text-gray-400" size={20} />
          </div>
          
          <div className="space-y-4">
            {chartData.map((data, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-sm text-gray-600 w-12">{data.month}</span>
                <div className="flex-1 mx-4">
                  <div className="bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-primary-600 h-2 rounded-full"
                      style={{ width: `${(data.properties / 80) * 100}%` }}
                    />
                  </div>
                </div>
                <span className="text-sm font-medium text-navy-900 w-8">{data.properties}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Views & Inquiries Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-navy-900">Views & Inquiries</h3>
            <TrendingUp className="text-gray-400" size={20} />
          </div>
          
          <div className="space-y-4">
            {chartData.map((data, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">{data.month}</span>
                  <div className="flex space-x-4">
                    <span className="text-xs text-blue-600">Views: {data.views}</span>
                    <span className="text-xs text-green-600">Inquiries: {data.inquiries}</span>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <div className="flex-1">
                    <div className="bg-gray-200 rounded-full h-1">
                      <div 
                        className="bg-blue-500 h-1 rounded-full"
                        style={{ width: `${(data.views / 15000) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="bg-gray-200 rounded-full h-1">
                      <div 
                        className="bg-green-500 h-1 rounded-full"
                        style={{ width: `${(data.inquiries / 300) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Top Properties */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-white rounded-lg shadow-sm border border-gray-200"
      >
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-navy-900">Top Performing Properties</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Property</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Views</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Inquiries</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Conversion</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {topProperties.map((property) => (
                <tr key={property.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-navy-900">{property.title}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                      {property.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{property.views}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{property.inquiries}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {((property.inquiries / property.views) * 100).toFixed(1)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Agent Performance */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="bg-white rounded-lg shadow-sm border border-gray-200"
      >
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-navy-900">Agent Performance</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Agent</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Properties</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Sales</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Revenue</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Success Rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {agentPerformance.map((agent) => (
                <tr key={agent.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-navy-900">{agent.name}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{agent.properties}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{agent.sales}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{formatCurrency(agent.revenue)}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {((agent.sales / agent.properties) * 100).toFixed(1)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default ReportsManagement;