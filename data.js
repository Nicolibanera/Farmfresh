// Mock Data for FarmFresh IASCS Demo

// Product Data
const productData = [
    { id: 'prod1', name: 'Organic Tomatoes', category: 'Vegetables', price: 8.50, unit: 'kg', shelfLife: 7 },
    { id: 'prod2', name: 'Ripe Bananas', category: 'Fruits', price: 4.00, unit: 'kg', shelfLife: 5 },
    { id: 'prod3', name: 'Fresh Carrots', category: 'Vegetables', price: 6.00, unit: 'kg', shelfLife: 14 },
    { id: 'prod4', name: 'Green Apples', category: 'Fruits', price: 12.00, unit: 'kg', shelfLife: 21 },
    { id: 'prod5', name: 'Red Onions', category: 'Vegetables', price: 5.50, unit: 'kg', shelfLife: 30 },
    { id: 'prod6', name: 'Fresh Milk', category: 'Dairy', price: 15.00, unit: 'liter', shelfLife: 7 },
    { id: 'prod7', name: 'Farm Eggs', category: 'Dairy', price: 25.00, unit: 'dozen', shelfLife: 14 },
    { id: 'prod8', name: 'Whole Wheat Bread', category: 'Bakery', price: 8.00, unit: 'loaf', shelfLife: 3 },
    { id: 'prod9', name: 'Bell Peppers', category: 'Vegetables', price: 10.00, unit: 'kg', shelfLife: 10 },
    { id: 'prod10', name: 'Pineapples', category: 'Fruits', price: 7.00, unit: 'each', shelfLife: 7 }
];

// Inventory Data
const inventoryData = [
    { 
        name: 'Organic Tomatoes', 
        category: 'Vegetables', 
        batchId: 'BATCH-001', 
        quantity: 100, 
        currentQuantity: 45, 
        unit: 'kg', 
        unitPrice: 6.50, 
        expiryDate: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0], // 2 days from now
        location: 'Shelf A1',
        farmerId: 'farmer1'
    },
    { 
        name: 'Ripe Bananas', 
        category: 'Fruits', 
        batchId: 'BATCH-002', 
        quantity: 80, 
        currentQuantity: 8, 
        unit: 'kg', 
        unitPrice: 3.00, 
        expiryDate: new Date(Date.now() + 86400000 * 1).toISOString().split('T')[0], // 1 day from now
        location: 'Shelf B2',
        farmerId: 'farmer2'
    },
    { 
        name: 'Fresh Carrots', 
        category: 'Vegetables', 
        batchId: 'BATCH-003', 
        quantity: 60, 
        currentQuantity: 25, 
        unit: 'kg', 
        unitPrice: 4.50, 
        expiryDate: new Date(Date.now() + 86400000 * 10).toISOString().split('T')[0], // 10 days from now
        location: 'Shelf C3',
        farmerId: 'farmer3'
    },
    { 
        name: 'Green Apples', 
        category: 'Fruits', 
        batchId: 'BATCH-004', 
        quantity: 120, 
        currentQuantity: 75, 
        unit: 'kg', 
        unitPrice: 9.00, 
        expiryDate: new Date(Date.now() + 86400000 * 15).toISOString().split('T')[0], // 15 days from now
        location: 'Shelf D4',
        farmerId: 'farmer4'
    },
    { 
        name: 'Fresh Milk', 
        category: 'Dairy', 
        batchId: 'BATCH-005', 
        quantity: 50, 
        currentQuantity: 15, 
        unit: 'liter', 
        unitPrice: 12.00, 
        expiryDate: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0], // 3 days from now
        location: 'Chilled A',
        farmerId: 'farmer5'
    },
    { 
        name: 'Farm Eggs', 
        category: 'Dairy', 
        batchId: 'BATCH-006', 
        quantity: 30, 
        currentQuantity: 30, 
        unit: 'dozen', 
        unitPrice: 20.00, 
        expiryDate: new Date(Date.now() + 86400000 * 10).toISOString().split('T')[0], // 10 days from now
        location: 'Chilled B',
        farmerId: 'farmer6'
    },
    { 
        name: 'Whole Wheat Bread', 
        category: 'Bakery', 
        batchId: 'BATCH-007', 
        quantity: 40, 
        currentQuantity: 5, 
        unit: 'loaf', 
        unitPrice: 6.00, 
        expiryDate: new Date(Date.now() + 86400000 * 1).toISOString().split('T')[0], // 1 day from now
        location: 'Bakery Shelf',
        farmerId: 'farmer7'
    }
];

// Procurement Data
const procurementData = [
    {
        id: 'proc1',
        date: new Date(Date.now() - 86400000 * 1).toISOString().split('T')[0], // Yesterday
        farmerName: 'Kofi Mensah',
        product: 'Organic Tomatoes',
        quantity: 50,
        unit: 'kg',
        unitPrice: 6.50,
        total: 325.00,
        quality: 'A',
        status: 'completed'
    },
    {
        id: 'proc2',
        date: new Date(Date.now() - 86400000 * 2).toISOString().split('T')[0], // 2 days ago
        farmerName: 'Ama Agyeman',
        product: 'Ripe Bananas',
        quantity: 40,
        unit: 'kg',
        unitPrice: 3.00,
        total: 120.00,
        quality: 'B',
        status: 'completed'
    },
    {
        id: 'proc3',
        date: new Date(Date.now() - 86400000 * 3).toISOString().split('T')[0], // 3 days ago
        farmerName: 'Yaw Boateng',
        product: 'Fresh Carrots',
        quantity: 30,
        unit: 'kg',
        unitPrice: 4.50,
        total: 135.00,
        quality: 'A',
        status: 'completed'
    },
    {
        id: 'proc4',
        date: new Date(Date.now() - 86400000 * 5).toISOString().split('T')[0], // 5 days ago
        farmerName: 'Esi Asante',
        product: 'Green Apples',
        quantity: 60,
        unit: 'kg',
        unitPrice: 9.00,
        total: 540.00,
        quality: 'A',
        status: 'completed'
    }
];

// Farmer Data
const farmerData = [
    {
        id: 'farmer1',
        name: 'Kofi Mensah',
        location: 'Aburi, Eastern Region',
        phone: '+233 24 123 4567',
        rating: 4.5,
        supplyCount: 24,
        paymentOnTime: 95,
        products: ['Tomatoes', 'Peppers', 'Onions']
    },
    {
        id: 'farmer2',
        name: 'Ama Agyeman',
        location: 'Kwahu, Eastern Region',
        phone: '+233 20 987 6543',
        rating: 4.2,
        supplyCount: 18,
        paymentOnTime: 90,
        products: ['Bananas', 'Plantains', 'Mangoes']
    },
    {
        id: 'farmer3',
        name: 'Yaw Boateng',
        location: 'Akropong, Eastern Region',
        phone: '+233 27 456 7890',
        rating: 4.7,
        supplyCount: 32,
        paymentOnTime: 98,
        products: ['Carrots', 'Cabbage', 'Lettuce']
    },
    {
        id: 'farmer4',
        name: 'Esi Asante',
        location: 'Mampong, Ashanti Region',
        phone: '+233 54 321 0987',
        rating: 4.8,
        supplyCount: 28,
        paymentOnTime: 99,
        products: ['Apples', 'Pears', 'Plums']
    },
    {
        id: 'farmer5',
        name: 'Kwame Osei',
        location: 'Nsawam, Eastern Region',
        phone: '+233 55 678 9012',
        rating: 4.3,
        supplyCount: 15,
        paymentOnTime: 92,
        products: ['Milk', 'Yogurt', 'Cheese']
    },
    {
        id: 'farmer6',
        name: 'Abena Kumi',
        location: 'Somanya, Eastern Region',
        phone: '+233 50 123 9876',
        rating: 4.6,
        supplyCount: 21,
        paymentOnTime: 96,
        products: ['Eggs', 'Chicken', 'Turkey']
    }
];

// Notification Data
const notificationData = [
    {
        title: 'Expiry Alert',
        message: '10kg of Ripe Bananas expiring tomorrow',
        type: 'warning',
        time: '08:45 AM'
    },
    {
        title: 'Low Stock',
        message: 'Whole Wheat Bread running low (5 loaves remaining)',
        type: 'warning',
        time: '09:30 AM'
    },
    {
        title: 'New Procurement',
        message: '50kg Organic Tomatoes received from Kofi Mensah',
        type: 'info',
        time: '10:15 AM'
    },
    {
        title: 'System Backup',
        message: 'Daily system backup completed successfully',
        type: 'success',
        time: '02:00 AM'
    },
    {
        title: 'Payment Processed',
        message: 'Farmer payments for week 24 processed',
        type: 'info',
        time: 'Yesterday, 04:30 PM'
    }
];