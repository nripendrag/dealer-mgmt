import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  FaHome, FaCar, FaUsers, FaChartLine, FaMoneyBillWave, 
  FaChartArea, FaServer, FaCog, FaSignOutAlt, FaChevronLeft,
  FaTachometerAlt, FaClipboardList, FaMapMarkedAlt, FaChartBar,
  FaFileInvoiceDollar, FaCalculator, FaChartPie, FaBrain,
  FaUpload, FaUserCog
} from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'framer-motion';

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();

  const menuItems = [
    {
      title: 'Dashboard',
      icon: FaHome,
      path: '/dashboard',
      roles: ['admin', 'manager', 'sales_executive', 'finance', 'operations']
    },
    {
      title: 'Executive Dashboard',
      icon: FaTachometerAlt,
      path: '/dashboard/executive',
      roles: ['admin', 'manager']
    },
    {
      title: 'Sales Dashboard',
      icon: FaChartLine,
      path: '/dashboard/sales',
      roles: ['admin', 'manager', 'sales_executive']
    },
    {
      title: 'Finance Dashboard',
      icon: FaMoneyBillWave,
      path: '/dashboard/finance',
      roles: ['admin', 'manager', 'finance']
    },
    {
      title: 'Vehicle Management',
      icon: FaCar,
      path: '/vehicles',
      roles: ['admin', 'manager', 'sales_executive', 'operations']
    },
    {
      title: 'Inventory Management',
      icon: FaClipboardList,
      path: '/inventory',
      roles: ['admin', 'manager', 'operations']
    },
    {
      title: 'Sales Performance',
      icon: FaChartBar,
      path: '/sales/performance',
      roles: ['admin', 'manager', 'sales_executive']
    },
    {
      title: 'Lead Management',
      icon: FaUsers,
      path: '/sales/leads',
      roles: ['admin', 'manager', 'sales_executive']
    },
    {
      title: 'Pipeline Management',
      icon: FaMapMarkedAlt,
      path: '/sales/pipeline',
      roles: ['admin', 'manager', 'sales_executive']
    },
    {
      title: 'Financial Reports',
      icon: FaFileInvoiceDollar,
      path: '/financial/reports',
      roles: ['admin', 'manager', 'finance']
    },
    {
      title: 'Profitability Analysis',
      icon: FaCalculator,
      path: '/financial/profitability',
      roles: ['admin', 'manager', 'finance']
    },
    {
      title: 'Expense Tracking',
      icon: FaChartPie,
      path: '/financial/expenses',
      roles: ['admin', 'manager', 'finance']
    },
    {
      title: 'Analytics',
      icon: FaChartArea,
      path: '/analytics',
      roles: ['admin', 'manager']
    },
    {
      title: 'Market Intelligence',
      icon: FaBrain,
      path: '/analytics/market-intelligence',
      roles: ['admin', 'manager']
    },
    {
      title: 'Predictive Analytics',
      icon: FaChartBar,
      path: '/analytics/predictive',
      roles: ['admin', 'manager']
    },
    {
      title: 'Data Import',
      icon: FaUpload,
      path: '/data-import',
      roles: ['admin', 'manager']
    },
    {
      title: 'User Management',
      icon: FaUserCog,
      path: '/admin/users',
      roles: ['admin']
    }
  ];

  const filteredMenuItems = menuItems.filter(item => 
    item.roles.includes(user?.role)
  );

  const MenuItem = ({ item }) => {
    const isActive = location.pathname === item.path;
    const Icon = item.icon;

    return (
      <motion.div
        whileHover={{ x: 5 }}
        whileTap={{ scale: 0.95 }}
      >
        <Link
          to={item.path}
          className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
            isActive
              ? 'bg-blue-100 text-blue-700 border-r-2 border-blue-600'
              : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          <Icon className={`w-5 h-5 mr-3 ${isActive ? 'text-blue-600' : 'text-gray-500'}`} />
          {!collapsed && <span>{item.title}</span>}
        </Link>
      </motion.div>
    );
  };

  return (
    <motion.div
      initial={{ width: 280 }}
      animate={{ width: collapsed ? 80 : 280 }}
      className="bg-white shadow-lg h-screen fixed left-0 top-0 z-50 transition-all duration-300"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center"
          >
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
              <FaCar className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900">Dealer MS</h1>
              <p className="text-xs text-gray-500">Management System</p>
            </div>
          </motion.div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <FaChevronLeft className={`w-4 h-4 text-gray-600 transition-transform ${collapsed ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {/* User Info */}
      {!collapsed && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="p-4 border-b border-gray-200"
        >
          <div className="flex items-center">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
              <span className="text-blue-600 font-semibold">
                {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
              </span>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">
                {user?.firstName} {user?.lastName}
              </p>
              <p className="text-xs text-gray-500 capitalize">{user?.role?.replace('_', ' ')}</p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Navigation Menu */}
      <nav className="flex-1 overflow-y-auto py-4">
        <div className="px-3 space-y-1">
          {filteredMenuItems.map((item, index) => (
            <MenuItem key={index} item={item} />
          ))}
        </div>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200">
        <button
          onClick={logout}
          className="flex items-center w-full px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
        >
          <FaSignOutAlt className="w-4 h-4 mr-3" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </motion.div>
  );
};

export default Sidebar;
