import React from 'react';
import { useQuery } from 'react-query';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import { 
  FaCar, FaUsers, FaChartLine, FaMoneyBillWave, 
  FaExclamationTriangle, FaCheckCircle, FaClock 
} from 'react-icons/fa';
import { motion } from 'framer-motion';

// Mock data for demonstration
const salesData = [
  { month: 'Jan', target: 50, actual: 45, revenue: 4500000 },
  { month: 'Feb', target: 55, actual: 52, revenue: 5200000 },
  { month: 'Mar', target: 60, actual: 58, revenue: 5800000 },
  { month: 'Apr', target: 65, actual: 62, revenue: 6200000 },
  { month: 'May', target: 70, actual: 68, revenue: 6800000 },
  { month: 'Jun', target: 75, actual: 72, revenue: 7200000 }
];

const inventoryData = [
  { name: 'Available', value: 45, color: '#10B981' },
  { name: 'In Transit', value: 12, color: '#F59E0B' },
  { name: 'Sold', value: 28, color: '#3B82F6' },
  { name: 'Service', value: 5, color: '#EF4444' }
];

const performanceData = [
  { name: 'Sales Team A', target: 100, achieved: 85 },
  { name: 'Sales Team B', target: 100, achieved: 92 },
  { name: 'Sales Team C', target: 100, achieved: 78 },
  { name: 'Sales Team D', target: 100, achieved: 95 }
];

const Dashboard = () => {
  // Mock queries - replace with actual API calls
  const { data: metrics, isLoading } = useQuery('dashboard-metrics', () => ({
    totalVehicles: 1250,
    availableVehicles: 45,
    monthlySales: 72,
    monthlyRevenue: 7200000,
    pendingDeliveries: 18,
    serviceVehicles: 5,
    activeLeads: 156,
    conversionRate: 68.5
  }));

  const StatCard = ({ title, value, icon: Icon, color, change }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-lg shadow-md p-6 border-l-4"
      style={{ borderLeftColor: color }}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          {change && (
            <p className={`text-sm ${change > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {change > 0 ? '+' : ''}{change}% from last month
            </p>
          )}
        </div>
        <div className={`p-3 rounded-full ${color} bg-opacity-10`}>
          <Icon className={`w-6 h-6 ${color}`} />
        </div>
      </div>
    </motion.div>
  );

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
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's what's happening today.</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-500">Last updated</p>
          <p className="text-sm font-medium">{new Date().toLocaleString()}</p>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Vehicles"
          value={metrics.totalVehicles}
          icon={FaCar}
          color="#3B82F6"
          change={5.2}
        />
        <StatCard
          title="Monthly Sales"
          value={metrics.monthlySales}
          icon={FaChartLine}
          color="#10B981"
          change={8.1}
        />
        <StatCard
          title="Monthly Revenue"
          value={`₹${(metrics.monthlyRevenue / 1000000).toFixed(1)}M`}
          icon={FaMoneyBillWave}
          color="#F59E0B"
          change={12.3}
        />
        <StatCard
          title="Active Leads"
          value={metrics.activeLeads}
          icon={FaUsers}
          color="#8B5CF6"
          change={-2.1}
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Performance */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-lg shadow-md p-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Sales Performance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => [value, '']} />
              <Legend />
              <Bar dataKey="target" fill="#E5E7EB" name="Target" />
              <Bar dataKey="actual" fill="#3B82F6" name="Actual" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Inventory Status */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-lg shadow-md p-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Inventory Status</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={inventoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {inventoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Additional Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Team Performance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow-md p-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Team Performance</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={performanceData} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="name" type="category" width={80} />
              <Tooltip />
              <Legend />
              <Bar dataKey="target" fill="#E5E7EB" name="Target" />
              <Bar dataKey="achieved" fill="#10B981" name="Achieved" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow-md p-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full flex items-center justify-between p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
              <span className="text-blue-700 font-medium">Add New Vehicle</span>
              <FaCar className="text-blue-600" />
            </button>
            <button className="w-full flex items-center justify-between p-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors">
              <span className="text-green-700 font-medium">Create Lead</span>
              <FaUsers className="text-green-600" />
            </button>
            <button className="w-full flex items-center justify-between p-3 bg-yellow-50 hover:bg-yellow-100 rounded-lg transition-colors">
              <span className="text-yellow-700 font-medium">Generate Report</span>
              <FaChartLine className="text-yellow-600" />
            </button>
          </div>
        </motion.div>

        {/* Alerts & Notifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow-md p-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Alerts & Notifications</h3>
          <div className="space-y-3">
            <div className="flex items-center p-3 bg-red-50 rounded-lg">
              <FaExclamationTriangle className="text-red-600 mr-3" />
              <div>
                <p className="text-sm font-medium text-red-800">Low Inventory Alert</p>
                <p className="text-xs text-red-600">5 vehicles need restocking</p>
              </div>
            </div>
            <div className="flex items-center p-3 bg-yellow-50 rounded-lg">
              <FaClock className="text-yellow-600 mr-3" />
              <div>
                <p className="text-sm font-medium text-yellow-800">Pending Deliveries</p>
                <p className="text-xs text-yellow-600">18 vehicles pending delivery</p>
              </div>
            </div>
            <div className="flex items-center p-3 bg-green-50 rounded-lg">
              <FaCheckCircle className="text-green-600 mr-3" />
              <div>
                <p className="text-sm font-medium text-green-800">Target Achieved</p>
                <p className="text-xs text-green-600">Monthly target exceeded by 8%</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
