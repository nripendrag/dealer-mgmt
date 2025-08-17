const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Vehicle = sequelize.define('Vehicle', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  dealerCode: {
    type: DataTypes.STRING(20),
    allowNull: false,
    index: true
  },
  commercialInvoice: {
    type: DataTypes.STRING(50),
    unique: true
  },
  gstInvoice: {
    type: DataTypes.STRING(50)
  },
  status: {
    type: DataTypes.ENUM('available', 'sold', 'in_transit', 'service', 'cancelled'),
    defaultValue: 'available'
  },
  tmInvoiceDate: {
    type: DataTypes.DATE
  },
  chassisNo: {
    type: DataTypes.STRING(50),
    unique: true,
    allowNull: false
  },
  physicalStatus: {
    type: DataTypes.STRING(50)
  },
  engineNo: {
    type: DataTypes.STRING(50)
  },
  productVc: {
    type: DataTypes.STRING(50)
  },
  productLine: {
    type: DataTypes.STRING(100)
  },
  lob: {
    type: DataTypes.STRING(50)
  },
  parentProductLine: {
    type: DataTypes.STRING(100)
  },
  productDescription: {
    type: DataTypes.TEXT
  },
  dealerPurchaseOrderPrice: {
    type: DataTypes.DECIMAL(15, 2)
  },
  businessUnit: {
    type: DataTypes.STRING(50)
  },
  loyMemberId: {
    type: DataTypes.STRING(50)
  },
  vehicleLocation: {
    type: DataTypes.STRING(100)
  },
  bodySerialNumber: {
    type: DataTypes.STRING(50)
  },
  amcNumber: {
    type: DataTypes.STRING(50)
  },
  amcStatus: {
    type: DataTypes.STRING(50)
  },
  amcStartDate: {
    type: DataTypes.DATE
  },
  amcEndDate: {
    type: DataTypes.DATE
  },
  amcStartKms: {
    type: DataTypes.INTEGER
  },
  amcEndKms: {
    type: DataTypes.INTEGER
  },
  amcType: {
    type: DataTypes.STRING(50)
  },
  urn: {
    type: DataTypes.STRING(50)
  },
  keyNo: {
    type: DataTypes.STRING(50)
  },
  model: {
    type: DataTypes.STRING(100)
  },
  emissionNorm: {
    type: DataTypes.STRING(50)
  },
  manufacturingDate: {
    type: DataTypes.DATE
  },
  salesOrderNo: {
    type: DataTypes.STRING(50)
  },
  shipmentTruckNo: {
    type: DataTypes.STRING(50)
  },
  dlrInvoiceNo: {
    type: DataTypes.STRING(50)
  },
  firstSaleDate: {
    type: DataTypes.DATE
  },
  classificationDate: {
    type: DataTypes.DATE
  },
  actualDeliveryDate: {
    type: DataTypes.DATE
  },
  ais140ControllerPartNumber: {
    type: DataTypes.STRING(100)
  },
  ais140SimNumber: {
    type: DataTypes.STRING(50)
  },
  ais140ImeiNumber: {
    type: DataTypes.STRING(50)
  },
  ais140DeviceSerialNumber: {
    type: DataTypes.STRING(50)
  },
  ais140EsimSupplier: {
    type: DataTypes.STRING(100)
  },
  deviceStartDate: {
    type: DataTypes.DATE
  },
  deviceEndDate: {
    type: DataTypes.DATE
  },
  chassisColor: {
    type: DataTypes.STRING(50)
  },
  transporterName: {
    type: DataTypes.STRING(100)
  },
  chassisAge: {
    type: DataTypes.INTEGER
  },
  sapSalesOrderNo: {
    type: DataTypes.STRING(50)
  },
  dealerPurchaseOrderNo: {
    type: DataTypes.STRING(50)
  },
  financierName: {
    type: DataTypes.STRING(100)
  },
  fbvIndicator: {
    type: DataTypes.STRING(10)
  },
  warrantyExpiryDate: {
    type: DataTypes.DATE
  },
  warrantyExpiryKm: {
    type: DataTypes.INTEGER
  },
  warrantyExpiryHours: {
    type: DataTypes.INTEGER
  },
  totalLossVehicle: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  sellingDealer: {
    type: DataTypes.STRING(100)
  },
  dealerResponsibleFor: {
    type: DataTypes.STRING(100)
  },
  policyNumber: {
    type: DataTypes.STRING(50)
  },
  policyStartDate: {
    type: DataTypes.DATE
  },
  policyEndDate: {
    type: DataTypes.DATE
  },
  insuranceCompany: {
    type: DataTypes.STRING(100)
  },
  odPremium: {
    type: DataTypes.DECIMAL(10, 2)
  },
  tpPremium: {
    type: DataTypes.DECIMAL(10, 2)
  },
  bookingRefNo: {
    type: DataTypes.STRING(50)
  },
  extdWarrantyPolicyNumber: {
    type: DataTypes.STRING(50)
  },
  insuranceType: {
    type: DataTypes.STRING(50)
  },
  contactAuthorization: {
    type: DataTypes.STRING(50)
  },
  ssi: {
    type: DataTypes.STRING(10)
  },
  dbDeliveredDate: {
    type: DataTypes.DATE
  },
  dbInspectionDate: {
    type: DataTypes.DATE
  },
  inspectionRequired: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  dbReceivedOkDate: {
    type: DataTypes.DATE
  },
  vahanUploadStatus: {
    type: DataTypes.STRING(50)
  },
  vahanUploadError: {
    type: DataTypes.TEXT
  },
  customerSegment: {
    type: DataTypes.STRING(50)
  },
  hsnCode: {
    type: DataTypes.STRING(20)
  },
  licenseNumber: {
    type: DataTypes.STRING(50)
  },
  productName: {
    type: DataTypes.STRING(100)
  },
  vcColor: {
    type: DataTypes.STRING(50)
  },
  loadBody: {
    type: DataTypes.STRING(100)
  },
  wheelBase: {
    type: DataTypes.STRING(50)
  },
  type: {
    type: DataTypes.STRING(50)
  },
  extdWarrantyFlag: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  extdWarrantyStartDate: {
    type: DataTypes.DATE
  },
  extdWarrantyEndDate: {
    type: DataTypes.DATE
  },
  extdWarrantyStartKm: {
    type: DataTypes.INTEGER
  },
  extdWarrantyEndKm: {
    type: DataTypes.INTEGER
  }
}, {
  tableName: 'vehicles',
  indexes: [
    {
      fields: ['dealerCode']
    },
    {
      fields: ['chassisNo']
    },
    {
      fields: ['status']
    },
    {
      fields: ['productLine']
    }
  ]
});

module.exports = Vehicle;
