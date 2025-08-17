import React, { useState, useMemo } from 'react';
import { useQuery } from 'react-query';
import { Link } from 'react-router-dom';
import { 
  FaSearch, FaFilter, FaEye, FaEdit, FaDownload, 
  FaCar, FaPlus, FaSort, FaSortUp, FaSortDown 
} from 'react-icons/fa';
import { motion } from 'framer-motion';
import Select from 'react-select';

// Mock data - replace with actual API call
const mockVehicles = [
  {
    id: 1,
    chassisNo: 'MAT812005L5F04096',
    model: '1109g LPT',
    productLine: 'ICV 10T - 12T',
    lob: 'ICV Trucks',
    status: 'available',
    dealerCode: '100A310',
    tmInvoiceDate: '2023-12-01',
    dealerPurchaseOrderPrice: 1525000,
    vehicleLocation: 'Showroom A',
    physicalStatus: 'Ready for Sale'
  },
  {
    id: 2,
    chassisNo: 'MAT816004L5G04507',
    model: '1412g LPT',
    productLine: 'ICV 13T - 14T',
    lob: 'ICV Trucks',
    status: 'sold',
    dealerCode: '100A310',
    tmInvoiceDate: '2023-11-15',
    dealerPurchaseOrderPrice: 1980000,
    vehicleLocation: 'Delivered',
    physicalStatus: 'Sold'
  },
  {
    id: 3,
    chassisNo: 'MAT810002L5H05364',
    model: '709g LPT',
    productLine: 'LCV 7T',
    lob: 'LCV',
    status: 'in_transit',
    dealerCode: '100A310',
    tmInvoiceDate: '2023-12-10',
    dealerPurchaseOrderPrice: 1329900,
    vehicleLocation: 'In Transit',
    physicalStatus: 'In Transit'
  }
];

const VehicleList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState(null);
  const [lobFilter, setLobFilter] = useState(null);
  const [sortField, setSortField] = useState('chassisNo');
  const [sortDirection, setSortDirection] = useState('asc');

  // Mock query - replace with actual API
  const { data: vehicles = mockVehicles, isLoading } = useQuery('vehicles', () => mockVehicles);

  const statusOptions = [
    { value: 'available', label: 'Available', color: '#10B981' },
    { value: 'sold', label: 'Sold', color: '#3B82F6' },
    { value: 'in_transit', label: 'In Transit', color: '#F59E0B' },
    { value: 'service', label: 'Service', color: '#EF4444' },
    { value: 'cancelled', label: 'Cancelled', color: '#6B7280' }
  ];

  const lobOptions = [
    { value: 'ICV Trucks', label: 'ICV Trucks' },
    { value: 'LCV', label: 'LCV' },
    { value: 'HCV Cargo', label: 'HCV Cargo' },
    { value: 'HCV Const', label: 'HCV Const' },
    { value: 'Buses', label: 'Buses' },
    { value: 'MCV Trucks', label: 'MCV Trucks' }
  ];

  const filteredAndSortedVehicles = useMemo(() => {
    let filtered = vehicles.filter(vehicle => {
      const matchesSearch = 
        vehicle.chassisNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        vehicle.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
        vehicle.productLine.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = !statusFilter || vehicle.status === statusFilter.value;
      const matchesLob = !lobFilter || vehicle.lob === lobFilter.value;
      
      return matchesSearch && matchesStatus && matchesLob;
    });

    // Sorting
    filtered.sort((a, b) => {
      let aValue = a[sortField];
      let bValue = b[sortField];
      
      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }
      
      if (sortDirection === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    return filtered;
  }, [vehicles, searchTerm, statusFilter, lobFilter, sortField, sortDirection]);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = statusOptions.find(option => option.value === status);
    return (
      <span 
        className="px-2 py-1 text-xs font-medium rounded-full"
        style={{ 
          backgroundColor: `${statusConfig?.color}20`, 
          color: statusConfig?.color 
        }}
      >
        {statusConfig?.label}
      </span>
    );
  };

  const SortIcon = ({ field }) => {
    if (sortField !== field) return <FaSort className="w-4 h-4 text-gray-400" />;
    return sortDirection === 'asc' 
      ? <FaSortUp className="w-4 h-4 text-blue-600" />
      : <FaSortDown className="w-4 h-4 text-blue-600" />;
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Vehicle Management</h1>
          <p className="text-gray-600">Manage your vehicle inventory and track vehicle lifecycle</p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <FaDownload className="w-4 h-4 mr-2" />
            Export
          </button>
          <Link
            to="/vehicles/new"
            className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <FaPlus className="w-4 h-4 mr-2" />
            Add Vehicle
          </Link>
        </div>
      </div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-lg shadow-md p-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="relative">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search by VIN, Model..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Status Filter */}
          <Select
            placeholder="Filter by Status"
            value={statusFilter}
            onChange={setStatusFilter}
            options={statusOptions}
            isClearable
            className="flex-1"
          />

          {/* LOB Filter */}
          <Select
            placeholder="Filter by LOB"
            value={lobFilter}
            onChange={setLobFilter}
            options={lobOptions}
            isClearable
            className="flex-1"
          />

          {/* Clear Filters */}
          <button
            onClick={() => {
              setSearchTerm('');
              setStatusFilter(null);
              setLobFilter(null);
            }}
            className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Clear Filters
          </button>
        </div>
      </motion.div>

      {/* Results Summary */}
      <div className="flex justify-between items-center">
        <p className="text-gray-600">
          Showing {filteredAndSortedVehicles.length} of {vehicles.length} vehicles
        </p>
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <FaCar className="w-4 h-4" />
          <span>Total Vehicles: {vehicles.length}</span>
        </div>
      </div>

      {/* Vehicle Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-lg shadow-md overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort('chassisNo')}
                >
                  <div className="flex items-center">
                    VIN Number
                    <SortIcon field="chassisNo" />
                  </div>
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort('model')}
                >
                  <div className="flex items-center">
                    Model
                    <SortIcon field="model" />
                  </div>
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort('productLine')}
                >
                  <div className="flex items-center">
                    Product Line
                    <SortIcon field="productLine" />
                  </div>
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort('lob')}
                >
                  <div className="flex items-center">
                    LOB
                    <SortIcon field="lob" />
                  </div>
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort('status')}
                >
                  <div className="flex items-center">
                    Status
                    <SortIcon field="status" />
                  </div>
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort('dealerPurchaseOrderPrice')}
                >
                  <div className="flex items-center">
                    Purchase Price
                    <SortIcon field="dealerPurchaseOrderPrice" />
                  </div>
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSort('vehicleLocation')}
                >
                  <div className="flex items-center">
                    Location
                    <SortIcon field="vehicleLocation" />
                  </div>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredAndSortedVehicles.map((vehicle, index) => (
                <motion.tr
                  key={vehicle.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-gray-50"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{vehicle.chassisNo}</div>
                    <div className="text-sm text-gray-500">{vehicle.dealerCode}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{vehicle.model}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{vehicle.productLine}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{vehicle.lob}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(vehicle.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      ₹{(vehicle.dealerPurchaseOrderPrice / 100000).toFixed(1)}L
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{vehicle.vehicleLocation}</div>
                    <div className="text-sm text-gray-500">{vehicle.physicalStatus}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <Link
                        to={`/vehicles/${vehicle.id}`}
                        className="text-blue-600 hover:text-blue-900 p-1"
                      >
                        <FaEye className="w-4 h-4" />
                      </Link>
                      <Link
                        to={`/vehicles/${vehicle.id}/edit`}
                        className="text-green-600 hover:text-green-900 p-1"
                      >
                        <FaEdit className="w-4 h-4" />
                      </Link>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default VehicleList;
