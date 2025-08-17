import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from 'react-query';
import { Toaster } from 'react-hot-toast';

// Layout Components
import Layout from './components/Layout/Layout';
import Sidebar from './components/Layout/Sidebar';
import Header from './components/Layout/Header';

// Authentication
import Login from './pages/Auth/Login';
import ProtectedRoute from './components/Auth/ProtectedRoute';

// Dashboard Pages
import Dashboard from './pages/Dashboard/Dashboard';
import ExecutiveDashboard from './pages/Dashboard/ExecutiveDashboard';
import SalesDashboard from './pages/Dashboard/SalesDashboard';
import FinanceDashboard from './pages/Dashboard/FinanceDashboard';

// Vehicle Management
import VehicleList from './pages/Vehicles/VehicleList';
import VehicleDetails from './pages/Vehicles/VehicleDetails';
import InventoryManagement from './pages/Vehicles/InventoryManagement';

// Sales Management
import SalesPerformance from './pages/Sales/SalesPerformance';
import LeadManagement from './pages/Sales/LeadManagement';
import PipelineManagement from './pages/Sales/PipelineManagement';

// Financial Management
import FinancialReports from './pages/Financial/FinancialReports';
import ProfitabilityAnalysis from './pages/Financial/ProfitabilityAnalysis';
import ExpenseTracking from './pages/Financial/ExpenseTracking';

// Analytics
import Analytics from './pages/Analytics/Analytics';
import MarketIntelligence from './pages/Analytics/MarketIntelligence';
import PredictiveAnalytics from './pages/Analytics/PredictiveAnalytics';

// Data Management
import DataImport from './pages/DataManagement/DataImport';
import UserManagement from './pages/Admin/UserManagement';

// Context
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';

// Styles
import './styles/global.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <Router>
            <div className="app">
              <Toaster 
                position="top-right"
                toastOptions={{
                  duration: 4000,
                  style: {
                    background: '#363636',
                    color: '#fff',
                  },
                }}
              />
              
              <Routes>
                {/* Public Routes */}
                <Route path="/login" element={<Login />} />
                
                {/* Protected Routes */}
                <Route path="/" element={
                  <ProtectedRoute>
                    <Layout>
                      <Sidebar />
                      <div className="main-content">
                        <Header />
                        <Dashboard />
                      </div>
                    </Layout>
                  </ProtectedRoute>
                } />
                
                {/* Dashboard Routes */}
                <Route path="/dashboard" element={
                  <ProtectedRoute>
                    <Layout>
                      <Sidebar />
                      <div className="main-content">
                        <Header />
                        <Dashboard />
                      </div>
                    </Layout>
                  </ProtectedRoute>
                } />
                
                <Route path="/dashboard/executive" element={
                  <ProtectedRoute roles={['admin', 'manager']}>
                    <Layout>
                      <Sidebar />
                      <div className="main-content">
                        <Header />
                        <ExecutiveDashboard />
                      </div>
                    </Layout>
                  </ProtectedRoute>
                } />
                
                <Route path="/dashboard/sales" element={
                  <ProtectedRoute roles={['admin', 'manager', 'sales_executive']}>
                    <Layout>
                      <Sidebar />
                      <div className="main-content">
                        <Header />
                        <SalesDashboard />
                      </div>
                    </Layout>
                  </ProtectedRoute>
                } />
                
                <Route path="/dashboard/finance" element={
                  <ProtectedRoute roles={['admin', 'manager', 'finance']}>
                    <Layout>
                      <Sidebar />
                      <div className="main-content">
                        <Header />
                        <FinanceDashboard />
                      </div>
                    </Layout>
                  </ProtectedRoute>
                } />
                
                {/* Vehicle Management Routes */}
                <Route path="/vehicles" element={
                  <ProtectedRoute>
                    <Layout>
                      <Sidebar />
                      <div className="main-content">
                        <Header />
                        <VehicleList />
                      </div>
                    </Layout>
                  </ProtectedRoute>
                } />
                
                <Route path="/vehicles/:id" element={
                  <ProtectedRoute>
                    <Layout>
                      <Sidebar />
                      <div className="main-content">
                        <Header />
                        <VehicleDetails />
                      </div>
                    </Layout>
                  </ProtectedRoute>
                } />
                
                <Route path="/inventory" element={
                  <ProtectedRoute>
                    <Layout>
                      <Sidebar />
                      <div className="main-content">
                        <Header />
                        <InventoryManagement />
                      </div>
                    </Layout>
                  </ProtectedRoute>
                } />
                
                {/* Sales Management Routes */}
                <Route path="/sales/performance" element={
                  <ProtectedRoute roles={['admin', 'manager', 'sales_executive']}>
                    <Layout>
                      <Sidebar />
                      <div className="main-content">
                        <Header />
                        <SalesPerformance />
                      </div>
                    </Layout>
                  </ProtectedRoute>
                } />
                
                <Route path="/sales/leads" element={
                  <ProtectedRoute roles={['admin', 'manager', 'sales_executive']}>
                    <Layout>
                      <Sidebar />
                      <div className="main-content">
                        <Header />
                        <LeadManagement />
                      </div>
                    </Layout>
                  </ProtectedRoute>
                } />
                
                <Route path="/sales/pipeline" element={
                  <ProtectedRoute roles={['admin', 'manager', 'sales_executive']}>
                    <Layout>
                      <Sidebar />
                      <div className="main-content">
                        <Header />
                        <PipelineManagement />
                      </div>
                    </Layout>
                  </ProtectedRoute>
                } />
                
                {/* Financial Management Routes */}
                <Route path="/financial/reports" element={
                  <ProtectedRoute roles={['admin', 'manager', 'finance']}>
                    <Layout>
                      <Sidebar />
                      <div className="main-content">
                        <Header />
                        <FinancialReports />
                      </div>
                    </Layout>
                  </ProtectedRoute>
                } />
                
                <Route path="/financial/profitability" element={
                  <ProtectedRoute roles={['admin', 'manager', 'finance']}>
                    <Layout>
                      <Sidebar />
                      <div className="main-content">
                        <Header />
                        <ProfitabilityAnalysis />
                      </div>
                    </Layout>
                  </ProtectedRoute>
                } />
                
                <Route path="/financial/expenses" element={
                  <ProtectedRoute roles={['admin', 'manager', 'finance']}>
                    <Layout>
                      <Sidebar />
                      <div className="main-content">
                        <Header />
                        <ExpenseTracking />
                      </div>
                    </Layout>
                  </ProtectedRoute>
                } />
                
                {/* Analytics Routes */}
                <Route path="/analytics" element={
                  <ProtectedRoute roles={['admin', 'manager']}>
                    <Layout>
                      <Sidebar />
                      <div className="main-content">
                        <Header />
                        <Analytics />
                      </div>
                    </Layout>
                  </ProtectedRoute>
                } />
                
                <Route path="/analytics/market-intelligence" element={
                  <ProtectedRoute roles={['admin', 'manager']}>
                    <Layout>
                      <Sidebar />
                      <div className="main-content">
                        <Header />
                        <MarketIntelligence />
                      </div>
                    </Layout>
                  </ProtectedRoute>
                } />
                
                <Route path="/analytics/predictive" element={
                  <ProtectedRoute roles={['admin', 'manager']}>
                    <Layout>
                      <Sidebar />
                      <div className="main-content">
                        <Header />
                        <PredictiveAnalytics />
                      </div>
                    </Layout>
                  </ProtectedRoute>
                } />
                
                {/* Data Management Routes */}
                <Route path="/data-import" element={
                  <ProtectedRoute roles={['admin', 'manager']}>
                    <Layout>
                      <Sidebar />
                      <div className="main-content">
                        <Header />
                        <DataImport />
                      </div>
                    </Layout>
                  </ProtectedRoute>
                } />
                
                {/* Admin Routes */}
                <Route path="/admin/users" element={
                  <ProtectedRoute roles={['admin']}>
                    <Layout>
                      <Sidebar />
                      <div className="main-content">
                        <Header />
                        <UserManagement />
                      </div>
                    </Layout>
                  </ProtectedRoute>
                } />
                
                {/* Catch all route */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </div>
          </Router>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
