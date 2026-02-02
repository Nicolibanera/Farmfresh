// Main Application
class FarmFreshIASCS {
    constructor() {
        this.currentPage = 'dashboard';
        this.currentSale = [];
        this.inventory = [];
        this.procurements = [];
        this.farmers = [];
        this.products = [];
        this.notifications = [];
        this.charts = {};
        
        this.init();
    }
    
    init() {
        // Initialize data
        this.loadData();
        
        // Initialize UI
        this.setupEventListeners();
        this.updateDateTime();
        this.loadPage(this.currentPage);
        this.loadNotifications();
        
        // Initialize charts
        this.initCharts();
        
        // Start auto-update
        setInterval(() => this.updateDateTime(), 60000);
        setInterval(() => this.checkExpiryAlerts(), 300000);
    }
    
    loadData() {
        // Load mock data from data.js
        this.inventory = inventoryData;
        this.procurements = procurementData;
        this.farmers = farmerData;
        this.products = productData;
        this.notifications = notificationData;
    }
    
    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const page = e.currentTarget.dataset.page;
                this.navigateTo(page);
            });
        });
        
        // Inventory Controls
        document.getElementById('addInventoryBtn')?.addEventListener('click', () => this.showAddInventoryForm());
        document.getElementById('inventorySearch')?.addEventListener('input', (e) => this.filterInventory(e.target.value));
        
        // Procurement Controls
        document.getElementById('newProcurementBtn')?.addEventListener('click', () => this.showProcurementForm());
        document.getElementById('cancelProcurement')?.addEventListener('click', () => this.hideProcurementForm());
        document.getElementById('saveProcurement')?.addEventListener('click', () => this.saveProcurement());
        
        // POS Controls
        document.getElementById('newSaleBtn')?.addEventListener('click', () => this.startNewSale());
        document.getElementById('completeSaleBtn')?.addEventListener('click', () => this.completeSale());
        document.getElementById('printReceiptBtn')?.addEventListener('click', () => this.printReceipt());
        
        // Traceability
        document.getElementById('traceSearchBtn')?.addEventListener('click', () => this.searchTraceability());
        
        // Analytics
        document.getElementById('reportPeriod')?.addEventListener('change', (e) => this.updateCharts(e.target.value));
        
        // Farmer Management
        document.getElementById('addFarmerBtn')?.addEventListener('click', () => this.showAddFarmerForm());
    }
    
    navigateTo(page) {
        // Update navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-page="${page}"]`).classList.add('active');
        
        // Update pages
        document.querySelectorAll('.page').forEach(pageEl => {
            pageEl.classList.remove('active');
        });
        document.getElementById(page).classList.add('active');
        
        // Load page content
        this.loadPage(page);
    }
    
    loadPage(page) {
        switch(page) {
            case 'dashboard':
                this.loadDashboard();
                break;
            case 'inventory':
                this.loadInventory();
                break;
            case 'procurement':
                this.loadProcurement();
                break;
            case 'sales':
                this.loadSales();
                break;
            case 'traceability':
                this.loadTraceability();
                break;
            case 'analytics':
                this.loadAnalytics();
                break;
            case 'farmers':
                this.loadFarmers();
                break;
        }
    }
    
    // Dashboard Functions
    loadDashboard() {
        // Update metrics
        this.updateDashboardMetrics();
        this.updateRecentActivities();
    }
    
    updateDashboardMetrics() {
        // Calculate total inventory value
        const totalValue = this.inventory.reduce((sum, item) => {
            return sum + (item.quantity * item.unitPrice);
        }, 0);
        
        // Calculate expiring items
        const expiringItems = this.inventory.filter(item => {
            const daysToExpiry = this.calculateDaysToExpiry(item.expiryDate);
            return daysToExpiry <= 2 && daysToExpiry > 0;
        }).length;
        
        // Calculate today's sales (mock)
        const todaySales = 3250;
        
        // Calculate weekly shrinkage (mock)
        const weeklyShrinkage = 420;
        
        // Update UI
        document.querySelector('.metric-card:nth-child(1) .metric-value').textContent = `GHS ${totalValue.toLocaleString()}`;
        document.querySelector('.metric-card:nth-child(2) .metric-value').textContent = `${expiringItems} items`;
        document.querySelector('.metric-card:nth-child(2) .metric-detail').textContent = `Value: GHS ${(expiringItems * 50).toLocaleString()}`;
        document.querySelector('.metric-card:nth-child(3) .metric-value').textContent = `GHS ${todaySales.toLocaleString()}`;
        document.querySelector('.metric-card:nth-child(4) .metric-value').textContent = `GHS ${weeklyShrinkage.toLocaleString()}`;
    }
    
    updateRecentActivities() {
        const activities = [
            {
                icon: 'fa-shopping-cart',
                text: 'Sale completed for Order #7892',
                time: '10:25 AM',
                amount: '+GHS 245'
            },
            {
                icon: 'fa-truck',
                text: 'New shipment received from Farmer Kofi',
                time: '9:15 AM',
                amount: '+50 kg Tomatoes'
            },
            {
                icon: 'fa-exclamation-triangle',
                text: 'Expiry alert: 10kg Bananas expiring tomorrow',
                time: '8:45 AM',
                amount: 'Alert',
                warning: true
            }
        ];
        
        const activityFeed = document.querySelector('.activity-feed');
        activityFeed.innerHTML = activities.map(activity => `
            <div class="activity-item">
                <div class="activity-icon">
                    <i class="fas ${activity.icon}"></i>
                </div>
                <div class="activity-details">
                    <span class="activity-text">${activity.text}</span>
                    <span class="activity-time">${activity.time}</span>
                </div>
                <span class="activity-amount ${activity.warning ? 'warning' : ''}">${activity.amount}</span>
            </div>
        `).join('');
    }
    
    // Inventory Functions
    loadInventory() {
        this.renderInventoryTable();
        this.loadExpiryAlerts();
    }
    
    renderInventoryTable() {
        const tbody = document.getElementById('inventoryTableBody');
        tbody.innerHTML = this.inventory.map(item => `
            <tr>
                <td>
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <div style="width: 30px; height: 30px; background: #2ecc71; border-radius: 4px;"></div>
                        <div>
                            <div style="font-weight: 600;">${item.name}</div>
                            <div style="font-size: 0.85rem; color: #95a5a6;">${item.category}</div>
                        </div>
                    </div>
                </td>
                <td>${item.batchId}</td>
                <td>
                    <div style="font-weight: 600;">${item.quantity} ${item.unit}</div>
                    <div style="font-size: 0.85rem; color: #95a5a6;">${item.currentQuantity} remaining</div>
                </td>
                <td>
                    <div>${this.formatDate(item.expiryDate)}</div>
                    <div style="font-size: 0.85rem; color: ${this.getExpiryColor(item.expiryDate)};">
                        ${this.getExpiryStatus(item.expiryDate)}
                    </div>
                </td>
                <td>
                    <span class="status-badge ${this.getStatusClass(item.expiryDate, item.currentQuantity)}">
                        ${this.getStatusText(item.expiryDate, item.currentQuantity)}
                    </span>
                </td>
                <td>${item.location}</td>
                <td>
                    <div style="display: flex; gap: 5px;">
                        <button class="btn" style="padding: 5px 10px; font-size: 0.85rem;" onclick="app.adjustStock('${item.batchId}')">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn" style="padding: 5px 10px; font-size: 0.85rem; background: #e74c3c;" onclick="app.removeStock('${item.batchId}')">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }
    
    loadExpiryAlerts() {
        const alertsContainer = document.getElementById('expiryAlerts');
        const expiringItems = this.inventory.filter(item => {
            const daysToExpiry = this.calculateDaysToExpiry(item.expiryDate);
            return daysToExpiry <= 2 && daysToExpiry > 0;
        });
        
        alertsContainer.innerHTML = expiringItems.map(item => `
            <div class="expiry-alert ${item.currentQuantity < 10 ? 'danger' : ''}">
                <div class="alert-info">
                    <h4>${item.name} (Batch: ${item.batchId})</h4>
                    <p>Expires: ${this.formatDate(item.expiryDate)} • ${item.currentQuantity} ${item.unit} remaining</p>
                </div>
                <div class="alert-actions">
                    <button class="btn btn-secondary" style="padding: 5px 10px;" onclick="app.applyDiscount('${item.batchId}')">
                        <i class="fas fa-tag"></i> Discount
                    </button>
                    <button class="btn btn-danger" style="padding: 5px 10px;" onclick="app.markAsWaste('${item.batchId}')">
                        <i class="fas fa-trash"></i> Waste
                    </button>
                </div>
            </div>
        `).join('');
    }
    
    filterInventory(searchTerm) {
        const filtered = this.inventory.filter(item => 
            item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.batchId.toLowerCase().includes(searchTerm.toLowerCase())
        );
        
        this.renderFilteredInventory(filtered);
    }
    
    renderFilteredInventory(filteredItems) {
        const tbody = document.getElementById('inventoryTableBody');
        tbody.innerHTML = filteredItems.map(item => `
            <tr>
                <td>${item.name}</td>
                <td>${item.batchId}</td>
                <td>${item.quantity} ${item.unit}</td>
                <td>${this.formatDate(item.expiryDate)}</td>
                <td><span class="status-badge ${this.getStatusClass(item.expiryDate, item.currentQuantity)}">
                    ${this.getStatusText(item.expiryDate, item.currentQuantity)}
                </span></td>
                <td>${item.location}</td>
                <td>
                    <button class="btn" style="padding: 5px 10px;" onclick="app.adjustStock('${item.batchId}')">
                        <i class="fas fa-edit"></i>
                    </button>
                </td>
            </tr>
        `).join('');
    }
    
    showAddInventoryForm() {
        // Implementation for adding new inventory
        alert('Add New Inventory form would open here. This is a demo.');
    }
    
    // Procurement Functions
    loadProcurement() {
        this.renderProcurementTable();
        this.populateFarmerSelect();
        this.populateProductSelect();
    }
    
    renderProcurementTable() {
        const tbody = document.getElementById('procurementTableBody');
        tbody.innerHTML = this.procurements.map(procurement => `
            <tr>
                <td>${this.formatDate(procurement.date)}</td>
                <td>${procurement.farmerName}</td>
                <td>${procurement.product}</td>
                <td>${procurement.quantity} ${procurement.unit}</td>
                <td>GHS ${procurement.unitPrice.toFixed(2)}</td>
                <td>GHS ${(procurement.quantity * procurement.unitPrice).toFixed(2)}</td>
                <td>
                    <span class="status-badge ${procurement.status === 'completed' ? 'status-fresh' : 'status-expiring'}">
                        ${procurement.status}
                    </span>
                </td>
            </tr>
        `).join('');
    }
    
    showProcurementForm() {
        document.getElementById('procurementForm').style.display = 'block';
    }
    
    hideProcurementForm() {
        document.getElementById('procurementForm').style.display = 'none';
    }
    
    populateFarmerSelect() {
        const select = document.getElementById('farmerSelect');
        select.innerHTML = '<option value="">Choose farmer...</option>' +
            this.farmers.map(farmer => `
                <option value="${farmer.id}">${farmer.name} - ${farmer.location}</option>
            `).join('');
    }
    
    populateProductSelect() {
        const select = document.getElementById('productSelect');
        select.innerHTML = '<option value="">Choose product...</option>' +
            this.products.map(product => `
                <option value="${product.id}">${product.name} (${product.category})</option>
            `).join('');
    }
    
    saveProcurement() {
        const farmerId = document.getElementById('farmerSelect').value;
        const productId = document.getElementById('productSelect').value;
        const quantity = parseFloat(document.getElementById('quantity').value);
        const price = parseFloat(document.getElementById('price').value);
        const quality = document.getElementById('quality').value;
        
        if (!farmerId || !productId || !quantity || !price) {
            alert('Please fill in all fields');
            return;
        }
        
        const farmer = this.farmers.find(f => f.id === farmerId);
        const product = this.products.find(p => p.id === productId);
        
        const newProcurement = {
            id: Date.now().toString(),
            date: new Date().toISOString().split('T')[0],
            farmerName: farmer.name,
            product: product.name,
            quantity: quantity,
            unit: product.unit,
            unitPrice: price,
            total: quantity * price,
            quality: quality,
            status: 'pending'
        };
        
        this.procurements.unshift(newProcurement);
        this.renderProcurementTable();
        this.hideProcurementForm();
        this.addNotification('New Procurement', `${quantity} ${product.unit} of ${product.name} from ${farmer.name} recorded.`, 'info');
        
        // Clear form
        document.getElementById('farmerSelect').value = '';
        document.getElementById('productSelect').value = '';
        document.getElementById('quantity').value = '';
        document.getElementById('price').value = '';
        document.getElementById('quality').value = 'A';
    }
    
    // POS Functions
    loadSales() {
        this.renderProductGrid();
        this.startNewSale();
    }
    
    renderProductGrid() {
        const grid = document.getElementById('productGrid');
        grid.innerHTML = this.products.map(product => `
            <div class="product-btn" onclick="app.addToCart('${product.id}')">
                <div class="product-name">${product.name}</div>
                <div class="product-price">GHS ${product.price.toFixed(2)}/${product.unit}</div>
                <div style="font-size: 0.85rem; color: #95a5a6;">${this.getStockStatus(product.id)}</div>
            </div>
        `).join('');
    }
    
    startNewSale() {
        this.currentSale = [];
        this.updateCartDisplay();
        
        // Update UI
        document.querySelectorAll('.payment-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector('[data-method="cash"]').classList.add('active');
        document.getElementById('amountPaid').value = '';
        
        // Update time
        document.getElementById('currentDate').textContent = this.formatDate(new Date());
    }
    
    addToCart(productId) {
        const product = this.products.find(p => p.id === productId);
        const existingItem = this.currentSale.find(item => item.productId === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
            existingItem.total = existingItem.quantity * existingItem.price;
        } else {
            this.currentSale.push({
                productId: product.id,
                name: product.name,
                price: product.price,
                quantity: 1,
                total: product.price,
                unit: product.unit
            });
        }
        
        this.updateCartDisplay();
    }
    
    updateCartDisplay() {
        const cartItems = document.getElementById('cartItems');
        const subtotal = this.currentSale.reduce((sum, item) => sum + item.total, 0);
        const discount = 0; // Could implement discount logic
        const total = subtotal - discount;
        
        cartItems.innerHTML = this.currentSale.map(item => `
            <div class="cart-item">
                <div>
                    <div style="font-weight: 600;">${item.name}</div>
                    <div style="font-size: 0.85rem; color: #95a5a6;">GHS ${item.price.toFixed(2)}/${item.unit}</div>
                </div>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <button class="btn" style="padding: 2px 8px;" onclick="app.updateQuantity('${item.productId}', -1)">
                        <i class="fas fa-minus"></i>
                    </button>
                    <span style="font-weight: 600;">${item.quantity}</span>
                    <button class="btn" style="padding: 2px 8px;" onclick="app.updateQuantity('${item.productId}', 1)">
                        <i class="fas fa-plus"></i>
                    </button>
                    <span style="font-weight: 600; min-width: 60px; text-align: right;">GHS ${item.total.toFixed(2)}</span>
                    <button class="btn" style="padding: 2px 8px; background: #e74c3c;" onclick="app.removeFromCart('${item.productId}')">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            </div>
        `).join('');
        
        document.getElementById('subtotal').textContent = `GHS ${subtotal.toFixed(2)}`;
        document.getElementById('discount').textContent = `GHS ${discount.toFixed(2)}`;
        document.getElementById('total').textContent = `GHS ${total.toFixed(2)}`;
    }
    
    updateQuantity(productId, change) {
        const item = this.currentSale.find(item => item.productId === productId);
        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) {
                this.removeFromCart(productId);
            } else {
                item.total = item.quantity * item.price;
                this.updateCartDisplay();
            }
        }
    }
    
    removeFromCart(productId) {
        this.currentSale = this.currentSale.filter(item => item.productId !== productId);
        this.updateCartDisplay();
    }
    
    completeSale() {
        if (this.currentSale.length === 0) {
            alert('Please add items to the sale');
            return;
        }
        
        const amountPaid = parseFloat(document.getElementById('amountPaid').value);
        const total = this.currentSale.reduce((sum, item) => sum + item.total, 0);
        
        if (!amountPaid || amountPaid < total) {
            alert(`Please enter payment amount of at least GHS ${total.toFixed(2)}`);
            return;
        }
        
        // Record sale
        const change = amountPaid - total;
        
        // Update inventory
        this.currentSale.forEach(item => {
            const inventoryItem = this.inventory.find(inv => 
                inv.name === item.name && inv.currentQuantity > 0
            );
            
            if (inventoryItem) {
                inventoryItem.currentQuantity = Math.max(0, inventoryItem.currentQuantity - item.quantity);
            }
        });
        
        // Show receipt
        alert(`Sale Completed!\nTotal: GHS ${total.toFixed(2)}\nPaid: GHS ${amountPaid.toFixed(2)}\nChange: GHS ${change.toFixed(2)}`);
        
        // Add notification
        this.addNotification('Sale Completed', `Sale of GHS ${total.toFixed(2)} completed successfully.`, 'success');
        
        // Start new sale
        this.startNewSale();
    }
    
    printReceipt() {
        if (this.currentSale.length === 0) {
            alert('No items in current sale');
            return;
        }
        
        const receiptWindow = window.open('', '_blank');
        const total = this.currentSale.reduce((sum, item) => sum + item.total, 0);
        
        receiptWindow.document.write(`
            <html>
            <head>
                <title>FarmFresh Receipt</title>
                <style>
                    body { font-family: monospace; padding: 20px; }
                    .header { text-align: center; margin-bottom: 20px; }
                    .item { display: flex; justify-content: space-between; margin: 5px 0; }
                    .total { font-weight: bold; border-top: 2px solid #000; padding-top: 10px; margin-top: 10px; }
                </style>
            </head>
            <body>
                <div class="header">
                    <h2>FarmFresh Ghana</h2>
                    <p>Oyarifa Mall, Accra</p>
                    <p>${new Date().toLocaleString()}</p>
                </div>
                ${this.currentSale.map(item => `
                    <div class="item">
                        <span>${item.name} x${item.quantity}</span>
                        <span>GHS ${item.total.toFixed(2)}</span>
                    </div>
                `).join('')}
                <div class="item total">
                    <span>TOTAL</span>
                    <span>GHS ${total.toFixed(2)}</span>
                </div>
                <p style="text-align: center; margin-top: 30px;">Thank you for shopping with FarmFresh!</p>
            </body>
            </html>
        `);
        
        receiptWindow.document.close();
        receiptWindow.print();
    }
    
    // Traceability Functions
    loadTraceability() {
        // Show sample traceability
        this.showSampleTraceability();
    }
    
    showSampleTraceability() {
        const view = document.getElementById('traceabilityView');
        view.innerHTML = `
            <h3>Sample Product Traceability: Organic Tomatoes</h3>
            <div class="trace-path">
                <div class="trace-step active">
                    <i class="fas fa-seedling"></i>
                </div>
                <div class="trace-step active">
                    <i class="fas fa-tractor"></i>
                </div>
                <div class="trace-step active">
                    <i class="fas fa-truck"></i>
                </div>
                <div class="trace-step active">
                    <i class="fas fa-warehouse"></i>
                </div>
                <div class="trace-step active">
                    <i class="fas fa-shopping-cart"></i>
                </div>
            </div>
            <div class="trace-details">
                <div class="detail-card">
                    <h4>Farm Source</h4>
                    <p>Kofi's Organic Farm, Aburi</p>
                </div>
                <div class="detail-card">
                    <h4>Harvest Date</h4>
                    <p>${this.formatDate(new Date(Date.now() - 86400000 * 2))}</p>
                </div>
                <div class="detail-card">
                    <h4>Batch ID</h4>
                    <p>TOMATO-2024-06-15-001</p>
                </div>
                <div class="detail-card">
                    <h4>Current Location</h4>
                    <p>FarmFresh Oyarifa Store</p>
                </div>
                <div class="detail-card">
                    <h4>Shelf Life</h4>
                    <p>5 days remaining</p>
                </div>
                <div class="detail-card">
                    <h4>Quality Grade</h4>
                    <p>Grade A</p>
                </div>
            </div>
        `;
    }
    
    searchTraceability() {
        const searchTerm = document.getElementById('traceSearch').value;
        if (!searchTerm) {
            alert('Please enter a batch ID or product name');
            return;
        }
        
        // In a real app, this would search the database
        this.showSampleTraceability();
        this.addNotification('Trace Search', `Search performed for: ${searchTerm}`, 'info');
    }
    
    // Analytics Functions
    loadAnalytics() {
        this.initCharts();
    }
    
    initCharts() {
        // Sales Trend Chart
        const salesCtx = document.getElementById('salesChart').getContext('2d');
        this.charts.sales = new Chart(salesCtx, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Sales (GHS)',
                    data: [2500, 3200, 2800, 3500, 4200, 3800, 4500],
                    borderColor: '#2ecc71',
                    backgroundColor: 'rgba(46, 204, 113, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { display: false }
                }
            }
        });
        
        // Top Products Chart
        const productsCtx = document.getElementById('topProductsChart').getContext('2d');
        this.charts.products = new Chart(productsCtx, {
            type: 'bar',
            data: {
                labels: ['Tomatoes', 'Bananas', 'Onions', 'Carrots', 'Apples'],
                datasets: [{
                    label: 'Units Sold',
                    data: [120, 85, 65, 45, 40],
                    backgroundColor: '#3498db'
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { display: false }
                }
            }
        });
        
        // Inventory Turnover Chart
        const inventoryCtx = document.getElementById('inventoryChart').getContext('2d');
        this.charts.inventory = new Chart(inventoryCtx, {
            type: 'doughnut',
            data: {
                labels: ['Fruits', 'Vegetables', 'Dairy', 'Bakery'],
                datasets: [{
                    data: [35, 40, 15, 10],
                    backgroundColor: ['#2ecc71', '#3498db', '#f39c12', '#9b59b6']
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { position: 'right' }
                }
            }
        });
        
        // Shrinkage Chart
        const shrinkageCtx = document.getElementById('shrinkageChart').getContext('2d');
        this.charts.shrinkage = new Chart(shrinkageCtx, {
            type: 'radar',
            data: {
                labels: ['Spoilage', 'Theft', 'Damage', 'Miscount', 'Quality Reject'],
                datasets: [{
                    label: 'Shrinkage Factors',
                    data: [65, 15, 10, 5, 5],
                    backgroundColor: 'rgba(231, 76, 60, 0.2)',
                    borderColor: '#e74c3c'
                }]
            },
            options: {
                responsive: true
            }
        });
    }
    
    updateCharts(period) {
        // Update charts based on selected period
        alert(`Charts updated for period: ${period}. In a real app, data would be fetched from API.`);
    }
    
    // Farmer Management Functions
    loadFarmers() {
        this.renderFarmerGrid();
    }
    
    renderFarmerGrid() {
        const grid = document.getElementById('farmersGrid');
        grid.innerHTML = this.farmers.map(farmer => `
            <div class="farmer-card">
                <div class="farmer-avatar">
                    <i class="fas fa-user"></i>
                </div>
                <div class="farmer-name">${farmer.name}</div>
                <div class="farmer-location">${farmer.location}</div>
                <div class="farmer-stats">
                    <div class="stat-item">
                        <div class="stat-value">${farmer.rating}/5</div>
                        <div class="stat-label">Rating</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-value">${farmer.supplyCount}</div>
                        <div class="stat-label">Supplies</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-value">${farmer.paymentOnTime}%</div>
                        <div class="stat-label">On Time</div>
                    </div>
                </div>
                <div style="margin-top: 15px;">
                    <button class="btn" style="width: 100%; padding: 8px;" onclick="app.viewFarmerDetails('${farmer.id}')">
                        View Details
                    </button>
                </div>
            </div>
        `).join('');
    }
    
    showAddFarmerForm() {
        // Implementation for adding new farmer
        alert('Add New Farmer form would open here. This is a demo.');
    }
    
    viewFarmerDetails(farmerId) {
        const farmer = this.farmers.find(f => f.id === farmerId);
        if (farmer) {
            alert(`Farmer Details:\n\nName: ${farmer.name}\nLocation: ${farmer.location}\nRating: ${farmer.rating}/5\nSupplies: ${farmer.supplyCount}\nPayment On Time: ${farmer.paymentOnTime}%`);
        }
    }
    
    // Notification Functions
    loadNotifications() {
        const list = document.getElementById('notificationsList');
        const count = document.getElementById('notificationCount');
        
        list.innerHTML = this.notifications.map(notification => `
            <div class="notification-item ${notification.type}">
                <div class="notification-title">${notification.title}</div>
                <div class="notification-message">${notification.message}</div>
                <div class="notification-time">${notification.time}</div>
            </div>
        `).join('');
        
        count.textContent = this.notifications.length;
    }
    
    addNotification(title, message, type = 'info') {
        const newNotification = {
            title: title,
            message: message,
            type: type,
            time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
        };
        
        this.notifications.unshift(newNotification);
        if (this.notifications.length > 5) {
            this.notifications.pop();
        }
        
        this.loadNotifications();
    }
    
    // Utility Functions
    updateDateTime() {
        const now = new Date();
        document.getElementById('currentTime').textContent = now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        document.getElementById('currentDate').textContent = now.toLocaleDateString('en-GB', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }
    
    checkExpiryAlerts() {
        // Check for items expiring soon
        const expiringSoon = this.inventory.filter(item => {
            const daysToExpiry = this.calculateDaysToExpiry(item.expiryDate);
            return daysToExpiry === 1; // Alert for items expiring tomorrow
        });
        
        if (expiringSoon.length > 0) {
            this.addNotification(
                'Expiry Alert',
                `${expiringSoon.length} items are expiring tomorrow. Check inventory for details.`,
                'warning'
            );
        }
    }
    
    calculateDaysToExpiry(expiryDate) {
        const expiry = new Date(expiryDate);
        const today = new Date();
        const diffTime = expiry - today;
        return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    }
    
    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        });
    }
    
    getExpiryColor(expiryDate) {
        const daysToExpiry = this.calculateDaysToExpiry(expiryDate);
        if (daysToExpiry <= 0) return '#e74c3c';
        if (daysToExpiry <= 2) return '#f39c12';
        return '#2ecc71';
    }
    
    getExpiryStatus(expiryDate) {
        const daysToExpiry = this.calculateDaysToExpiry(expiryDate);
        if (daysToExpiry <= 0) return 'Expired';
        if (daysToExpiry === 1) return 'Expires tomorrow';
        if (daysToExpiry <= 3) return `Expires in ${daysToExpiry} days`;
        return `Expires in ${daysToExpiry} days`;
    }
    
    getStatusClass(expiryDate, currentQuantity) {
        const daysToExpiry = this.calculateDaysToExpiry(expiryDate);
        if (daysToExpiry <= 0) return 'status-expired';
        if (daysToExpiry <= 2) return 'status-expiring';
        if (currentQuantity < 10) return 'status-expiring'; // Low stock
        return 'status-fresh';
    }
    
    getStatusText(expiryDate, currentQuantity) {
        const daysToExpiry = this.calculateDaysToExpiry(expiryDate);
        if (daysToExpiry <= 0) return 'Expired';
        if (daysToExpiry <= 2) return 'Expiring Soon';
        if (currentQuantity < 10) return 'Low Stock';
        return 'Fresh';
    }
    
    getStockStatus(productId) {
        const product = this.products.find(p => p.id === productId);
        const inventoryItem = this.inventory.find(inv => inv.name === product.name);
        
        if (!inventoryItem || inventoryItem.currentQuantity === 0) {
            return 'Out of Stock';
        } else if (inventoryItem.currentQuantity < 10) {
            return `Low Stock (${inventoryItem.currentQuantity} ${product.unit})`;
        } else {
            return 'In Stock';
        }
    }
    
    // Business Logic Functions (for demo purposes)
    adjustStock(batchId) {
        const quantity = prompt('Enter new quantity:');
        if (quantity !== null) {
            const qty = parseFloat(quantity);
            if (!isNaN(qty) && qty >= 0) {
                const item = this.inventory.find(i => i.batchId === batchId);
                if (item) {
                    item.currentQuantity = qty;
                    this.renderInventoryTable();
                    this.addNotification('Stock Adjusted', `Stock for ${item.name} (${batchId}) adjusted to ${qty} ${item.unit}`, 'info');
                }
            }
        }
    }
    
    removeStock(batchId) {
        if (confirm('Are you sure you want to remove this stock item?')) {
            this.inventory = this.inventory.filter(i => i.batchId !== batchId);
            this.renderInventoryTable();
            this.addNotification('Stock Removed', `Stock item ${batchId} has been removed`, 'warning');
        }
    }
    
    applyDiscount(batchId) {
        const discount = prompt('Enter discount percentage (0-100):');
        if (discount !== null) {
            const disc = parseFloat(discount);
            if (!isNaN(disc) && disc >= 0 && disc <= 100) {
                this.addNotification('Discount Applied', `${disc}% discount applied to batch ${batchId}`, 'success');
                alert(`${disc}% discount applied to batch ${batchId}`);
            }
        }
    }
    
    markAsWaste(batchId) {
        if (confirm('Mark this batch as waste?')) {
            const item = this.inventory.find(i => i.batchId === batchId);
            if (item) {
                item.currentQuantity = 0;
                this.renderInventoryTable();
                this.addNotification('Waste Recorded', `${item.name} (${batchId}) marked as waste`, 'danger');
            }
        }
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new FarmFreshIASCS();
});