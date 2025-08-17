import React, { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { 
  FaUpload, FaFileCsv, FaCheckCircle, FaExclamationTriangle, 
  FaDownload, FaSync, FaDatabase, FaChartLine, FaUsers,
  FaMoneyBillWave, FaCar, FaClipboardList, FaMapMarkedAlt
} from 'react-icons/fa';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const DataImport = () => {
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [importStatus, setImportStatus] = useState({});
  const [isImporting, setIsImporting] = useState(false);

  const fileTypes = [
    {
      name: 'Vehicle Data',
      icon: FaCar,
      description: 'Import vehicle inventory and specifications',
      acceptedFiles: ['vehicles.csv', 'vehicle_sales.csv', 'vehicles_purchase.csv'],
      color: 'blue'
    },
    {
      name: 'Sales Data',
      icon: FaChartLine,
      description: 'Import sales performance and pipeline data',
      acceptedFiles: ['mis_sales.csv', 'pipeline.csv', 'order.csv'],
      color: 'green'
    },
    {
      name: 'Financial Data',
      icon: FaMoneyBillWave,
      description: 'Import financial reports and profitability data',
      acceptedFiles: ['Invoice.csv', 'cancellation.csv'],
      color: 'yellow'
    },
    {
      name: 'Manpower Data',
      icon: FaUsers,
      description: 'Import employee and team performance data',
      acceptedFiles: ['manpower.csv'],
      color: 'purple'
    },
    {
      name: 'Pricing Data',
      icon: FaClipboardList,
      description: 'Import vehicle pricing and configuration data',
      acceptedFiles: ['vehicles_pricelist.csv'],
      color: 'indigo'
    }
  ];

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      'text/csv': ['.csv'],
      'application/vnd.ms-excel': ['.xls'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx']
    },
    onDrop: (acceptedFiles) => {
      const newFiles = acceptedFiles.map(file => ({
        id: Date.now() + Math.random(),
        file,
        status: 'pending',
        progress: 0,
        errors: [],
        warnings: []
      }));
      setUploadedFiles(prev => [...prev, ...newFiles]);
      toast.success(`${acceptedFiles.length} file(s) uploaded successfully!`);
    }
  });

  const handleImport = async (fileId) => {
    setIsImporting(true);
    setImportStatus(prev => ({ ...prev, [fileId]: 'importing' }));

    // Simulate import process
    const file = uploadedFiles.find(f => f.id === fileId);
    if (!file) return;

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulate success/failure
      const isSuccess = Math.random() > 0.2;
      
      if (isSuccess) {
        setImportStatus(prev => ({ ...prev, [fileId]: 'completed' }));
        toast.success(`${file.file.name} imported successfully!`);
      } else {
        setImportStatus(prev => ({ ...prev, [fileId]: 'failed' }));
        toast.error(`Failed to import ${file.file.name}`);
      }
    } catch (error) {
      setImportStatus(prev => ({ ...prev, [fileId]: 'failed' }));
      toast.error(`Error importing ${file.file.name}: ${error.message}`);
    } finally {
      setIsImporting(false);
    }
  };

  const handleBulkImport = async () => {
    setIsImporting(true);
    
    for (const file of uploadedFiles) {
      if (importStatus[file.id] !== 'completed') {
        await handleImport(file.id);
        await new Promise(resolve => setTimeout(resolve, 500)); // Small delay between imports
      }
    }
    
    setIsImporting(false);
    toast.success('Bulk import completed!');
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <FaCheckCircle className="w-5 h-5 text-green-600" />;
      case 'failed':
        return <FaExclamationTriangle className="w-5 h-5 text-red-600" />;
      case 'importing':
        return <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>;
      default:
        return <FaFileCsv className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'completed':
        return 'Imported Successfully';
      case 'failed':
        return 'Import Failed';
      case 'importing':
        return 'Importing...';
      default:
        return 'Pending Import';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 bg-green-50';
      case 'failed':
        return 'text-red-600 bg-red-50';
      case 'importing':
        return 'text-blue-600 bg-blue-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Data Import</h1>
          <p className="text-gray-600">Import data from TML CRM, CSV files, and external sources</p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <FaSync className="w-4 h-4 mr-2" />
            Sync TML CRM
          </button>
          <button className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
            <FaDownload className="w-4 h-4 mr-2" />
            Download Template
          </button>
        </div>
      </div>

      {/* File Type Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {fileTypes.map((type, index) => {
          const Icon = type.icon;
          return (
            <motion.div
              key={type.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`bg-white rounded-lg shadow-md p-6 border-l-4 border-${type.color}-500`}
            >
              <div className="flex items-center mb-4">
                <div className={`p-3 rounded-lg bg-${type.color}-100 mr-4`}>
                  <Icon className={`w-6 h-6 text-${type.color}-600`} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{type.name}</h3>
                  <p className="text-sm text-gray-600">{type.description}</p>
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-xs font-medium text-gray-500 uppercase">Accepted Files:</p>
                <div className="flex flex-wrap gap-1">
                  {type.acceptedFiles.map(file => (
                    <span key={file} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                      {file}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Upload Area */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-lg shadow-md p-8"
      >
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
            isDragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'
          }`}
        >
          <input {...getInputProps()} />
          <FaUpload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {isDragActive ? 'Drop files here' : 'Drag & drop files here'}
          </h3>
          <p className="text-gray-600 mb-4">
            or click to select files (CSV, XLS, XLSX)
          </p>
          <div className="text-sm text-gray-500">
            <p>Supported formats: CSV, Excel (.xls, .xlsx)</p>
            <p>Maximum file size: 50MB per file</p>
          </div>
        </div>
      </motion.div>

      {/* Uploaded Files */}
      {uploadedFiles.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow-md p-6"
        >
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Uploaded Files</h3>
            <button
              onClick={handleBulkImport}
              disabled={isImporting}
              className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
            >
              <FaDatabase className="w-4 h-4 mr-2" />
              {isImporting ? 'Importing...' : 'Import All'}
            </button>
          </div>

          <div className="space-y-4">
            {uploadedFiles.map((file) => (
              <motion.div
                key={file.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
              >
                <div className="flex items-center space-x-4">
                  <FaFileCsv className="w-8 h-8 text-blue-600" />
                  <div>
                    <h4 className="font-medium text-gray-900">{file.file.name}</h4>
                    <p className="text-sm text-gray-500">
                      {(file.file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className={`flex items-center space-x-2 px-3 py-1 rounded-full ${getStatusColor(importStatus[file.id])}`}>
                    {getStatusIcon(importStatus[file.id])}
                    <span className="text-sm font-medium">
                      {getStatusText(importStatus[file.id])}
                    </span>
                  </div>

                  {importStatus[file.id] !== 'completed' && (
                    <button
                      onClick={() => handleImport(file.id)}
                      disabled={isImporting || importStatus[file.id] === 'importing'}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
                    >
                      {importStatus[file.id] === 'importing' ? 'Importing...' : 'Import'}
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Import Statistics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-6"
      >
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-lg mr-4">
              <FaDatabase className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Total Records</p>
              <p className="text-2xl font-bold text-gray-900">12,450</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg mr-4">
              <FaCheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Successfully Imported</p>
              <p className="text-2xl font-bold text-gray-900">11,890</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <div className="p-3 bg-red-100 rounded-lg mr-4">
              <FaExclamationTriangle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Failed Imports</p>
              <p className="text-2xl font-bold text-gray-900">560</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <div className="p-3 bg-yellow-100 rounded-lg mr-4">
              <FaSync className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Last Sync</p>
              <p className="text-2xl font-bold text-gray-900">2h ago</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default DataImport;
