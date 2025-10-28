import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Download,
  Upload,
  Trash2,
  Database,
  HardDrive,
  AlertTriangle,
  CheckCircle,
  RefreshCw
} from 'lucide-react';
import Button from '../ui/Button';
import { 
  exportAllData,
  importAllData,
  clearAllStorage,
  getStorageSizeFormatted,
  getProperties,
  getAgents,
  getCategories,
  getMessages,
  getSettings
} from '../../utils/localStorage';

const DataManagement = () => {
  const [isExporting, setIsExporting] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [importFile, setImportFile] = useState(null);

  // Get data statistics
  const getDataStats = () => {
    return {
      properties: getProperties([]).length,
      agents: getAgents([]).length,
      categories: getCategories([]).length,
      messages: getMessages([]).length,
      storageSize: getStorageSizeFormatted()
    };
  };

  const [stats, setStats] = useState(getDataStats());

  // Refresh statistics
  const refreshStats = () => {
    setStats(getDataStats());
  };

  // Export all data
  const handleExport = async () => {
    setIsExporting(true);
    
    try {
      const data = exportAllData();
      const dataStr = JSON.stringify(data, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      
      // Create download link
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `elite-homes-backup-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      alert('Data exported successfully!');
    } catch (error) {
      console.error('Export error:', error);
      alert('Error exporting data!');
    } finally {
      setIsExporting(false);
    }
  };

  // Handle file selection for import
  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    setImportFile(file);
  };

  // Import data from file
  const handleImport = async () => {
    if (!importFile) {
      alert('Please select a file to import!');
      return;
    }

    setIsImporting(true);

    try {
      const fileContent = await importFile.text();
      const data = JSON.parse(fileContent);
      
      // Validate data structure
      if (!data || typeof data !== 'object') {
        throw new Error('Invalid file format');
      }

      // Confirm import
      const confirmImport = window.confirm(
        'This will replace all current data. Are you sure you want to continue?'
      );

      if (confirmImport) {
        const success = importAllData(data);
        if (success) {
          refreshStats();
          alert('Data imported successfully! Please refresh the page to see changes.');
        } else {
          throw new Error('Import failed');
        }
      }
    } catch (error) {
      console.error('Import error:', error);
      alert('Error importing data! Please check the file format.');
    } finally {
      setIsImporting(false);
      setImportFile(null);
      // Reset file input
      const fileInput = document.querySelector('input[type="file"]');
      if (fileInput) fileInput.value = '';
    }
  };

  // Clear all data
  const handleClearAll = () => {
    const confirmClear = window.confirm(
      'This will permanently delete ALL data including properties, agents, categories, messages, and settings. This action cannot be undone. Are you sure?'
    );

    if (confirmClear) {
      const doubleConfirm = window.confirm(
        'Last warning: This will delete EVERYTHING. Type "DELETE" in the next prompt to confirm.'
      );

      if (doubleConfirm) {
        const finalConfirm = prompt('Type "DELETE" to confirm:');
        if (finalConfirm === 'DELETE') {
          const success = clearAllStorage();
          if (success) {
            refreshStats();
            alert('All data cleared successfully! Please refresh the page.');
          } else {
            alert('Error clearing data!');
          }
        } else {
          alert('Deletion cancelled.');
        }
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">Data Management</h1>
          <p className="text-gray-600">Backup, restore, and manage your application data</p>
        </div>
        <Button onClick={refreshStats} variant="outline" className="flex items-center">
          <RefreshCw size={20} className="mr-2" />
          Refresh Stats
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-4 rounded-lg shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Properties</p>
              <p className="text-xl font-bold text-navy-900">{stats.properties}</p>
            </div>
            <Database className="text-blue-500" size={24} />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white p-4 rounded-lg shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Agents</p>
              <p className="text-xl font-bold text-navy-900">{stats.agents}</p>
            </div>
            <Database className="text-green-500" size={24} />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white p-4 rounded-lg shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Categories</p>
              <p className="text-xl font-bold text-navy-900">{stats.categories}</p>
            </div>
            <Database className="text-purple-500" size={24} />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white p-4 rounded-lg shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Messages</p>
              <p className="text-xl font-bold text-navy-900">{stats.messages}</p>
            </div>
            <Database className="text-yellow-500" size={24} />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white p-4 rounded-lg shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Storage Size</p>
              <p className="text-xl font-bold text-navy-900">{stats.storageSize}</p>
            </div>
            <HardDrive className="text-red-500" size={24} />
          </div>
        </motion.div>
      </div>

      {/* Data Operations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Export Data */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
        >
          <div className="flex items-center mb-4">
            <Download className="text-blue-600 mr-3" size={24} />
            <h3 className="text-lg font-semibold text-navy-900">Export Data</h3>
          </div>
          <p className="text-gray-600 mb-4">
            Download a complete backup of all your data including properties, agents, categories, messages, and settings.
          </p>
          <Button 
            onClick={handleExport} 
            disabled={isExporting}
            className="w-full flex items-center justify-center"
          >
            {isExporting ? (
              <>
                <RefreshCw size={16} className="mr-2 animate-spin" />
                Exporting...
              </>
            ) : (
              <>
                <Download size={16} className="mr-2" />
                Export All Data
              </>
            )}
          </Button>
        </motion.div>

        {/* Import Data */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
        >
          <div className="flex items-center mb-4">
            <Upload className="text-green-600 mr-3" size={24} />
            <h3 className="text-lg font-semibold text-navy-900">Import Data</h3>
          </div>
          <p className="text-gray-600 mb-4">
            Restore data from a previously exported backup file. This will replace all current data.
          </p>
          <div className="space-y-3">
            <input
              type="file"
              accept=".json"
              onChange={handleFileSelect}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
            />
            <Button 
              onClick={handleImport} 
              disabled={isImporting || !importFile}
              variant="outline"
              className="w-full flex items-center justify-center"
            >
              {isImporting ? (
                <>
                  <RefreshCw size={16} className="mr-2 animate-spin" />
                  Importing...
                </>
              ) : (
                <>
                  <Upload size={16} className="mr-2" />
                  Import Data
                </>
              )}
            </Button>
          </div>
        </motion.div>

        {/* Clear All Data */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white p-6 rounded-lg shadow-sm border border-red-200"
        >
          <div className="flex items-center mb-4">
            <AlertTriangle className="text-red-600 mr-3" size={24} />
            <h3 className="text-lg font-semibold text-red-900">Danger Zone</h3>
          </div>
          <p className="text-gray-600 mb-4">
            Permanently delete all data from local storage. This action cannot be undone.
          </p>
          <Button 
            onClick={handleClearAll}
            variant="outline"
            className="w-full flex items-center justify-center border-red-300 text-red-700 hover:bg-red-50"
          >
            <Trash2 size={16} className="mr-2" />
            Clear All Data
          </Button>
        </motion.div>
      </div>

      {/* Information */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-blue-50 border border-blue-200 rounded-lg p-4"
      >
        <div className="flex items-start">
          <CheckCircle className="text-blue-600 mr-3 mt-0.5" size={20} />
          <div>
            <h4 className="text-blue-900 font-medium mb-1">Local Storage Information</h4>
            <p className="text-blue-800 text-sm">
              All data is stored locally in your browser's localStorage. Data persists between sessions but is specific to this browser and domain. 
              Regular backups are recommended to prevent data loss.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default DataManagement;