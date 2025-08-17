# 🚗 Dealer Management System

A comprehensive dealer management system for vehicle dealerships that integrates with TML CRM, provides real-time analytics, and manages day-to-day operations efficiently.

## 🎯 Features

### 📊 **Dashboard & Analytics**
- **Executive Dashboard**: High-level KPIs and business overview
- **Sales Dashboard**: Performance tracking and lead management
- **Finance Dashboard**: Profitability analysis and expense tracking
- **Real-time Analytics**: Live data visualization and insights

### 🚙 **Vehicle Management**
- **VIN Tracking**: Complete vehicle lifecycle from purchase to customer
- **Inventory Management**: Real-time status updates (available/sold/in transit)
- **Vehicle Details**: Comprehensive specifications and history
- **Purchase to Sale Timeline**: Track every step of the process

### 👥 **Sales Performance**
- **Individual Dashboards**: Salesperson performance tracking
- **Lead Management**: Conversion rate optimization
- **Pipeline Management**: Sales stage tracking
- **Target vs Actual**: Performance comparison

### 💰 **Financial Management**
- **Profitability Analysis**: Per vehicle and overall analysis
- **Expense Tracking**: Budget management and cost control
- **Tally Integration**: Automated financial data sync
- **Financial Reports**: Comprehensive reporting

### 📈 **Market Intelligence**
- **Competitor Analysis**: Market positioning insights
- **Geographical Analysis**: Territory performance tracking
- **Predictive Analytics**: Sales forecasting and trends
- **Customer Segmentation**: Behavior analysis

### 🔄 **Data Integration**
- **TML CRM Integration**: CSV data import/export
- **Tally Integration**: Financial data synchronization
- **CSV Import**: Bulk data upload functionality
- **Real-time Sync**: Automated data refresh

## 🛠️ Tech Stack

### Frontend
- **React.js**: Modern UI framework
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Smooth animations
- **Recharts**: Data visualization
- **React Query**: Data fetching and caching

### Backend
- **Node.js**: Server runtime
- **Express.js**: Web framework
- **PostgreSQL**: Primary database
- **Sequelize**: ORM for database management
- **JWT**: Authentication

### Deployment
- **Azure**: Cloud hosting platform
- **Docker**: Containerization (optional)

## 📁 Project Structure

```
dealer-mgmt/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── context/       # React context
│   │   ├── styles/        # CSS styles
│   │   └── utils/         # Utility functions
│   └── public/            # Static assets
├── server/                # Node.js backend
│   ├── config/           # Configuration files
│   ├── models/           # Database models
│   ├── routes/           # API routes
│   ├── controllers/      # Business logic
│   ├── middleware/       # Custom middleware
│   └── utils/            # Utility functions
├── raw-data-csv/         # CSV data files
└── docs/                 # Documentation
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dealer-mgmt
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Set up environment variables**
   ```bash
   # Create .env file in server directory
   cp server/.env.example server/.env
   
   # Edit the .env file with your configuration
   DB_NAME=dealer_management
   DB_USER=your_db_user
   DB_PASSWORD=your_db_password
   DB_HOST=localhost
   DB_PORT=5432
   JWT_SECRET=your_jwt_secret
   ```

4. **Set up database**
   ```bash
   # Create PostgreSQL database
   createdb dealer_management
   
   # Run database migrations (if any)
   cd server
   npm run db:migrate
   ```

5. **Start development servers**
   ```bash
   # Start both frontend and backend
   npm run dev
   
   # Or start separately
   npm run server  # Backend on port 5000
   npm run client  # Frontend on port 3000
   ```

6. **Access the application**
   - Frontend: http://localhost:3001
   - Backend API: http://localhost:5000
   - API Documentation: http://localhost:5000/api-docs

## 📊 Data Integration

### Supported CSV Files
- `vehicles.csv` - Vehicle inventory data
- `vehicle_sales.csv` - Sales transaction data
- `vehicles_purchase.csv` - Purchase data
- `mis_sales.csv` - Sales performance data
- `pipeline.csv` - Sales pipeline data
- `order.csv` - Order management data
- `Invoice.csv` - Invoice data
- `cancellation.csv` - Cancelled invoice data
- `manpower.csv` - Employee data
- `vehicles_pricelist.csv` - Pricing data

### Import Process
1. Navigate to **Data Import** page
2. Upload CSV files via drag & drop
3. Review file validation
4. Execute import process
5. Monitor import status and errors

## 👥 User Roles & Permissions

### Admin
- Full system access
- User management
- System configuration
- All analytics and reports

### Manager
- Team performance monitoring
- Financial reports
- Sales analytics
- Inventory management

### Sales Executive
- Individual performance tracking
- Lead management
- Customer data access
- Sales pipeline management

### Finance
- Financial reports
- Expense tracking
- Profitability analysis
- Budget management

### Operations
- Inventory management
- Vehicle tracking
- Data import/export
- System maintenance

## 📈 Key Metrics

### Business Metrics
- **Total Vehicles**: Complete inventory count
- **Monthly Sales**: Sales performance tracking
- **Revenue**: Financial performance
- **Conversion Rate**: Lead to sale efficiency
- **Inventory Turnover**: Stock management efficiency

### Performance Metrics
- **Sales Targets**: Goal achievement tracking
- **Team Performance**: Individual and team metrics
- **Customer Satisfaction**: Service quality indicators
- **Market Share**: Competitive positioning

## 🔧 Configuration

### Environment Variables
```env
# Database
DB_NAME=dealer_management
DB_USER=postgres
DB_PASSWORD=password
DB_HOST=localhost
DB_PORT=5432

# JWT
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=24h

# Server
PORT=5000
NODE_ENV=development

# Client
REACT_APP_API_URL=http://localhost:5000
```

### Database Configuration
- **PostgreSQL**: Primary database
- **Connection Pool**: Optimized for 100 concurrent users
- **Indexes**: Performance optimization for large datasets
- **Backup**: Automated backup strategy

## 🚀 Deployment

### Azure Deployment
1. **Set up Azure resources**
   - Azure SQL Database
   - App Service for backend
   - Static Web App for frontend

2. **Configure environment variables**
   - Database connection strings
   - JWT secrets
   - API endpoints

3. **Deploy application**
   ```bash
   # Build frontend
   npm run build
   
   # Deploy to Azure
   az webapp up --name dealer-management-api
   ```

### Production Considerations
- **SSL/TLS**: Secure communication
- **Rate Limiting**: API protection
- **Monitoring**: Application insights
- **Backup**: Automated data backup
- **Scaling**: Auto-scaling configuration

## 📚 API Documentation

### Authentication
```http
POST /api/auth/login
POST /api/auth/logout
GET /api/auth/me
```

### Vehicles
```http
GET /api/vehicles
GET /api/vehicles/:id
POST /api/vehicles
PUT /api/vehicles/:id
DELETE /api/vehicles/:id
```

### Analytics
```http
GET /api/analytics/dashboard
GET /api/analytics/sales
GET /api/analytics/financial
GET /api/analytics/predictive
```

### Data Import
```http
POST /api/data-import/upload
POST /api/data-import/process
GET /api/data-import/status
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## 🔮 Roadmap

### Phase 1 (Current)
- ✅ Core system architecture
- ✅ Basic CRUD operations
- ✅ Data import functionality
- ✅ Dashboard implementation

### Phase 2 (Next)
- 🔄 Advanced analytics
- 🔄 Mobile application
- 🔄 Real-time notifications
- 🔄 Advanced reporting

### Phase 3 (Future)
- 📋 AI-powered insights
- 📋 Predictive analytics
- 📋 Multi-dealer support
- 📋 Advanced integrations

---

**Built with ❤️ for efficient dealer management**