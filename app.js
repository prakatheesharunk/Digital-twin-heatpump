// Heat Pump Digital Twin Dashboard - BULLETPROOF NAVIGATION VERSION
class HeatPumpDigitalTwin {
    constructor() {
        this.currentPage = 'dashboard';
        this.charts = {};
        this.updateInterval = null;
        this.refreshRate = 3000; // 3 seconds
        this.isReady = false;
        
        // Real-time data arrays
        this.data = {
            timestamps: [],
            cop: [],
            evaporatorTemp: [],
            condenserTemp: [],
            ambientTemp: [],
            lowPressure: [],
            highPressure: [],
            powerConsumption: [],
            efficiency: [],
            waterFlow: 19.2,
            supplyWaterTemp: 45.0
        };
        
        // Control parameters
        this.controls = {
            setpointTemp: 21,
            supplyWaterTemp: 45,
            compressorSpeed: 70,
            fanSpeed: 80,
            operatingMode: 'Auto',
            defrostInterval: 60,
            hysteresis: 2
        };
        
        // System state
        this.systemState = {
            isDefrosting: false,
            defrostTimer: 0,
            compressorRunning: true,
            fanRunning: true,
            alerts: [],
            systemLogs: []
        };
        
        this.init();
    }
    
    init() {
        console.log('🚀 Heat Pump Dashboard - Bulletproof Navigation Version');
        
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.startApp();
            });
        } else {
            this.startApp();
        }
    }
    
    startApp() {
        console.log('🔥 Starting application...');
        
        // 1. Generate data first
        this.generateInitialData();
        
        // 2. Setup bulletproof navigation
        this.setupBulletproofNavigation();
        
        // 3. Initialize charts
        setTimeout(() => {
            this.initializeAllCharts();
            console.log('✅ Charts ready');
        }, 100);
        
        // 4. Start updates
        setTimeout(() => {
            this.startRealTimeUpdates();
            console.log('🔄 Updates started');
        }, 300);
        
        // 5. Show dashboard and mark ready
        setTimeout(() => {
            this.showPage('dashboard');
            this.isReady = true;
            console.log('🎉 Application ready!');
        }, 200);
    }
    
    setupBulletproofNavigation() {
        console.log('🛡️ Setting up bulletproof navigation...');
        
        // Simple, direct approach - no complex event handling
        const navItems = document.querySelectorAll('.nav-item');
        
        navItems.forEach(item => {
            const pageId = item.dataset.page;
            
            // Remove existing listeners
            item.onclick = null;
            
            // Add simple click handler
            item.onclick = (e) => {
                e.preventDefault();
                console.log(`🎯 DIRECT NAV TO: ${pageId}`);
                this.navigateTo(pageId);
                return false;
            };
            
            // Also handle other events
            item.onmousedown = (e) => e.preventDefault();
            item.style.cursor = 'pointer';
        });
        
        console.log('✅ Bulletproof navigation ready');
    }
    
    navigateTo(pageId) {
        console.log(`🚀 NAVIGATING TO: ${pageId}`);
        
        if (!this.isReady) {
            console.log('⏳ App not ready, queuing navigation...');
            setTimeout(() => this.navigateTo(pageId), 100);
            return;
        }
        
        // 1. Update navigation visual state IMMEDIATELY
        this.updateNavHighlight(pageId);
        
        // 2. Update page title IMMEDIATELY
        this.updatePageTitle(pageId);
        
        // 3. Show the page IMMEDIATELY
        this.showPage(pageId);
        
        // 4. Initialize page content
        setTimeout(() => {
            this.initializePage(pageId);
        }, 50);
        
        console.log(`✅ Navigation to ${pageId} completed`);
    }
    
    updateNavHighlight(pageId) {
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            if (item.dataset.page === pageId) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }
    
    updatePageTitle(pageId) {
        const titleMap = {
            'dashboard': 'Dashboard Overview',
            'monitoring': 'Real-Time Monitoring',
            'control': 'Control Panel',
            'status': 'System Status',
            'analytics': 'Performance Analytics',
            'faults': 'Fault Detection',
            'settings': 'Settings'
        };
        
        const titleElement = document.getElementById('current-page-title');
        if (titleElement && titleMap[pageId]) {
            titleElement.textContent = titleMap[pageId];
        }
    }
    
    showPage(pageId) {
        console.log(`📄 SHOWING PAGE: ${pageId}`);
        
        // FORCE hide all pages
        const allPages = document.querySelectorAll('.page-content');
        allPages.forEach(page => {
            page.classList.add('hidden');
            page.style.display = 'none';
        });
        
        // FORCE show target page
        const targetPage = document.getElementById(`${pageId}-page`);
        if (targetPage) {
            targetPage.classList.remove('hidden');
            targetPage.style.display = 'block';
            this.currentPage = pageId;
            console.log(`✅ Page ${pageId} now visible`);
        } else {
            console.error(`❌ Page not found: ${pageId}-page`);
        }
    }
    
    initializePage(pageId) {
        console.log(`🔧 Initializing page: ${pageId}`);
        
        switch (pageId) {
            case 'dashboard':
                this.updateKPIs();
                break;
            case 'monitoring':
                console.log('📊 Initializing monitoring charts...');
                this.initializeMonitoringChartsNow();
                this.updateMonitoringCharts();
                break;
            case 'control':
                this.updateControlPanel();
                break;
            case 'status':
                this.updateSystemStatus();
                break;
            case 'analytics':
                this.updateAnalytics();
                break;
            case 'faults':
                this.updateFaultDetection();
                break;
        }
    }
    
    generateInitialData() {
        console.log('📈 Generating initial data...');
        const now = Date.now();
        
        // Generate 30 initial data points for smooth charts
        for (let i = 29; i >= 0; i--) {
            const timestamp = new Date(now - i * this.refreshRate);
            this.data.timestamps.push(timestamp.toLocaleTimeString());
            
            // Generate realistic heat pump data
            this.data.cop.push(this.calculateCOP());
            this.data.evaporatorTemp.push(this.calculateEvaporatorTemp());
            this.data.condenserTemp.push(this.calculateCondenserTemp());
            this.data.ambientTemp.push(this.calculateAmbientTemp());
            this.data.lowPressure.push(this.calculateLowPressure());
            this.data.highPressure.push(this.calculateHighPressure());
            this.data.powerConsumption.push(this.calculatePowerConsumption());
            this.data.efficiency.push(this.calculateEfficiency());
        }
        
        console.log(`✅ Generated ${this.data.timestamps.length} data points`);
    }
    
    initializeAllCharts() {
        console.log('🎯 Initializing all charts...');
        
        // Common chart configuration
        const commonConfig = {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: { color: '#f5f5f5', font: { size: 12 } }
                }
            },
            scales: {
                x: {
                    ticks: { color: '#f5f5f5', maxTicksLimit: 8 },
                    grid: { color: 'rgba(245, 245, 245, 0.1)' }
                },
                y: {
                    ticks: { color: '#f5f5f5' },
                    grid: { color: 'rgba(245, 245, 245, 0.1)' }
                }
            }
        };
        
        try {
            this.initializeDashboardCharts(commonConfig);
            this.initializeMonitoringCharts(commonConfig);
            this.initializeAnalyticsCharts(commonConfig);
            console.log('✅ All charts initialized');
        } catch (error) {
            console.error('❌ Error initializing charts:', error);
        }
    }
    
    initializeDashboardCharts(commonConfig) {
        const dailyCanvas = document.getElementById('daily-performance-chart');
        if (dailyCanvas) {
            try {
                if (this.charts.dailyPerformance) {
                    this.charts.dailyPerformance.destroy();
                }
                
                this.charts.dailyPerformance = new Chart(dailyCanvas, {
                    type: 'bar',
                    data: {
                        labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
                        datasets: [{
                            label: 'COP',
                            data: [3.8, 4.1, 4.3, 4.2, 4.0, 3.9],
                            backgroundColor: '#1FB8CD',
                            borderColor: '#1FB8CD',
                            borderWidth: 1
                        }]
                    },
                    options: {
                        ...commonConfig,
                        plugins: { ...commonConfig.plugins, legend: { display: false } }
                    }
                });
                console.log('📊 Dashboard chart ready');
            } catch (error) {
                console.error('❌ Dashboard chart error:', error);
            }
        }
    }
    
    initializeMonitoringCharts(commonConfig) {
        console.log('📊 Initializing monitoring charts...');
        
        this.initializeCOPChart(commonConfig);
        this.initializeTemperatureChart(commonConfig);
        this.initializePressureChart(commonConfig);
        this.initializePowerChart(commonConfig);
        this.initializeEfficiencyChart(commonConfig);
        this.initializeGaugeCharts();
        
        console.log('✅ Monitoring charts ready');
    }
    
    initializeMonitoringChartsNow() {
        // Force re-initialization for monitoring page
        console.log('🔥 FORCE initializing monitoring charts...');
        
        const commonConfig = {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: { color: '#f5f5f5', font: { size: 12 } }
                }
            },
            scales: {
                x: {
                    ticks: { color: '#f5f5f5', maxTicksLimit: 8 },
                    grid: { color: 'rgba(245, 245, 245, 0.1)' }
                },
                y: {
                    ticks: { color: '#f5f5f5' },
                    grid: { color: 'rgba(245, 245, 245, 0.1)' }
                }
            }
        };
        
        // Give DOM time to render then initialize
        setTimeout(() => {
            this.initializeMonitoringCharts(commonConfig);
        }, 100);
    }
    
    initializeCOPChart(commonConfig) {
        const canvas = document.getElementById('copChart');
        if (!canvas) {
            console.error('❌ COP chart canvas not found');
            return;
        }
        
        try {
            if (this.charts.copChart) {
                this.charts.copChart.destroy();
            }
            
            this.charts.copChart = new Chart(canvas, {
                type: 'line',
                data: {
                    labels: [...this.data.timestamps],
                    datasets: [{
                        label: 'COP',
                        data: [...this.data.cop],
                        borderColor: '#00BFFF',
                        backgroundColor: 'rgba(0, 191, 255, 0.1)',
                        tension: 0.4,
                        fill: true,
                        borderWidth: 2,
                        pointRadius: 1
                    }, {
                        label: 'Target (4.2)',
                        data: Array(this.data.cop.length).fill(4.2),
                        borderColor: '#888',
                        borderDash: [5, 5],
                        fill: false,
                        pointRadius: 0
                    }]
                },
                options: {
                    ...commonConfig,
                    scales: {
                        ...commonConfig.scales,
                        y: { ...commonConfig.scales.y, min: 2.5, max: 6.0 }
                    }
                }
            });
            console.log('✅ COP chart initialized');
        } catch (error) {
            console.error('❌ COP chart error:', error);
        }
    }
    
    initializeTemperatureChart(commonConfig) {
        const canvas = document.getElementById('temperatureChart');
        if (!canvas) return;
        
        try {
            if (this.charts.temperatureChart) {
                this.charts.temperatureChart.destroy();
            }
            
            this.charts.temperatureChart = new Chart(canvas, {
                type: 'line',
                data: {
                    labels: [...this.data.timestamps],
                    datasets: [{
                        label: 'Evaporator',
                        data: [...this.data.evaporatorTemp],
                        borderColor: '#00BFFF',
                        fill: false,
                        tension: 0.4,
                        borderWidth: 2,
                        pointRadius: 1
                    }, {
                        label: 'Condenser',
                        data: [...this.data.condenserTemp],
                        borderColor: '#FFA500',
                        fill: false,
                        tension: 0.4,
                        borderWidth: 2,
                        pointRadius: 1
                    }, {
                        label: 'Ambient',
                        data: [...this.data.ambientTemp],
                        borderColor: '#FF6B6B',
                        fill: false,
                        tension: 0.4,
                        borderWidth: 2,
                        pointRadius: 1
                    }]
                },
                options: {
                    ...commonConfig,
                    scales: {
                        ...commonConfig.scales,
                        y: { ...commonConfig.scales.y, min: -5, max: 65 }
                    }
                }
            });
            console.log('✅ Temperature chart initialized');
        } catch (error) {
            console.error('❌ Temperature chart error:', error);
        }
    }
    
    initializePressureChart(commonConfig) {
        const canvas = document.getElementById('pressureChart');
        if (!canvas) return;
        
        try {
            if (this.charts.pressureChart) {
                this.charts.pressureChart.destroy();
            }
            
            this.charts.pressureChart = new Chart(canvas, {
                type: 'line',
                data: {
                    labels: [...this.data.timestamps],
                    datasets: [{
                        label: 'Low Pressure',
                        data: [...this.data.lowPressure],
                        borderColor: '#00BFFF',
                        fill: false,
                        tension: 0.4,
                        borderWidth: 2,
                        pointRadius: 1
                    }, {
                        label: 'High Pressure',
                        data: [...this.data.highPressure],
                        borderColor: '#FF6B6B',
                        fill: false,
                        tension: 0.4,
                        borderWidth: 2,
                        pointRadius: 1
                    }]
                },
                options: {
                    ...commonConfig,
                    scales: {
                        ...commonConfig.scales,
                        y: { ...commonConfig.scales.y, min: 5, max: 35 }
                    }
                }
            });
            console.log('✅ Pressure chart initialized');
        } catch (error) {
            console.error('❌ Pressure chart error:', error);
        }
    }
    
    initializePowerChart(commonConfig) {
        const canvas = document.getElementById('powerChart');
        if (!canvas) return;
        
        try {
            if (this.charts.powerChart) {
                this.charts.powerChart.destroy();
            }
            
            this.charts.powerChart = new Chart(canvas, {
                type: 'line',
                data: {
                    labels: [...this.data.timestamps],
                    datasets: [{
                        label: 'Power (kW)',
                        data: [...this.data.powerConsumption],
                        borderColor: '#00BFFF',
                        backgroundColor: 'rgba(0, 191, 255, 0.3)',
                        fill: true,
                        tension: 0.4,
                        borderWidth: 2,
                        pointRadius: 1
                    }]
                },
                options: {
                    ...commonConfig,
                    scales: {
                        ...commonConfig.scales,
                        y: { ...commonConfig.scales.y, min: 5, max: 8 }
                    }
                }
            });
            console.log('✅ Power chart initialized');
        } catch (error) {
            console.error('❌ Power chart error:', error);
        }
    }
    
    initializeEfficiencyChart(commonConfig) {
        const canvas = document.getElementById('efficiencyChart');
        if (!canvas) return;
        
        try {
            if (this.charts.efficiencyChart) {
                this.charts.efficiencyChart.destroy();
            }
            
            this.charts.efficiencyChart = new Chart(canvas, {
                type: 'line',
                data: {
                    labels: [...this.data.timestamps],
                    datasets: [{
                        label: 'Efficiency %',
                        data: [...this.data.efficiency],
                        borderColor: '#00FF7F',
                        backgroundColor: 'rgba(0, 255, 127, 0.1)',
                        fill: true,
                        tension: 0.4,
                        borderWidth: 2,
                        pointRadius: 1
                    }, {
                        label: 'Target (85%)',
                        data: Array(this.data.efficiency.length).fill(85),
                        borderColor: '#888',
                        borderDash: [5, 5],
                        fill: false,
                        pointRadius: 0
                    }]
                },
                options: {
                    ...commonConfig,
                    scales: {
                        ...commonConfig.scales,
                        y: { ...commonConfig.scales.y, min: 60, max: 100 }
                    }
                }
            });
            console.log('✅ Efficiency chart initialized');
        } catch (error) {
            console.error('❌ Efficiency chart error:', error);
        }
    }
    
    initializeGaugeCharts() {
        // Water Flow Gauge
        const flowCanvas = document.getElementById('waterFlowGauge');
        if (flowCanvas) {
            try {
                if (this.charts.waterFlowGauge) {
                    this.charts.waterFlowGauge.destroy();
                }
                
                const flowValue = this.data.waterFlow;
                const flowPercentage = ((flowValue - 15) / (25 - 15)) * 100;
                
                this.charts.waterFlowGauge = new Chart(flowCanvas, {
                    type: 'doughnut',
                    data: {
                        datasets: [{
                            data: [flowPercentage, 100 - flowPercentage],
                            backgroundColor: [
                                this.getGaugeColor(flowValue, 15, 25),
                                'rgba(93, 135, 143, 0.2)'
                            ],
                            borderWidth: 0,
                            circumference: Math.PI,
                            rotation: Math.PI,
                            cutout: '70%'
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: { display: false },
                            tooltip: { enabled: false }
                        }
                    }
                });
                console.log('✅ Flow gauge initialized');
            } catch (error) {
                console.error('❌ Flow gauge error:', error);
            }
        }
        
        // Water Temperature Gauge
        const tempCanvas = document.getElementById('waterTempGauge');
        if (tempCanvas) {
            try {
                if (this.charts.waterTempGauge) {
                    this.charts.waterTempGauge.destroy();
                }
                
                const tempValue = this.data.supplyWaterTemp;
                const tempPercentage = ((tempValue - 35) / (60 - 35)) * 100;
                
                this.charts.waterTempGauge = new Chart(tempCanvas, {
                    type: 'doughnut',
                    data: {
                        datasets: [{
                            data: [tempPercentage, 100 - tempPercentage],
                            backgroundColor: [
                                this.getGaugeColor(tempValue, 35, 60),
                                'rgba(93, 135, 143, 0.2)'
                            ],
                            borderWidth: 0,
                            circumference: Math.PI,
                            rotation: Math.PI,
                            cutout: '70%'
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: { display: false },
                            tooltip: { enabled: false }
                        }
                    }
                });
                console.log('✅ Temperature gauge initialized');
            } catch (error) {
                console.error('❌ Temperature gauge error:', error);
            }
        }
    }
    
    initializeAnalyticsCharts(commonConfig) {
        // Performance Trends Chart
        const trendsCanvas = document.getElementById('performance-trends-chart');
        if (trendsCanvas) {
            try {
                if (this.charts.performanceTrends) {
                    this.charts.performanceTrends.destroy();
                }
                
                this.charts.performanceTrends = new Chart(trendsCanvas, {
                    type: 'line',
                    data: {
                        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
                        datasets: [{
                            label: 'Average COP',
                            data: [4.1, 4.2, 4.0, 4.3],
                            borderColor: '#1FB8CD',
                            tension: 0.4
                        }, {
                            label: 'Efficiency %',
                            data: [85, 87, 83, 89],
                            borderColor: '#FFC185',
                            tension: 0.4
                        }]
                    },
                    options: commonConfig
                });
                console.log('✅ Performance trends chart ready');
            } catch (error) {
                console.error('❌ Performance trends error:', error);
            }
        }
        
        // Energy Consumption Chart
        const energyCanvas = document.getElementById('energy-consumption-chart');
        if (energyCanvas) {
            try {
                if (this.charts.energyConsumption) {
                    this.charts.energyConsumption.destroy();
                }
                
                this.charts.energyConsumption = new Chart(energyCanvas, {
                    type: 'bar',
                    data: {
                        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                        datasets: [{
                            label: 'Energy (kWh)',
                            data: [142, 156, 148, 162, 158, 145, 139],
                            backgroundColor: '#5D878F',
                            borderColor: '#5D878F',
                            borderWidth: 1
                        }]
                    },
                    options: commonConfig
                });
                console.log('✅ Energy consumption chart ready');
            } catch (error) {
                console.error('❌ Energy consumption error:', error);
            }
        }
    }
    
    // Data calculation methods
    calculateCOP() {
        let baseCOP = 4.2;
        const time = Date.now() / 1000;
        
        // Ambient temperature effect
        const ambientTemp = 20 + Math.sin(time / 3600) * 5;
        baseCOP *= (1 - (20 - ambientTemp) * 0.015);
        
        // Compressor load effect
        const compressorLoad = this.controls.compressorSpeed / 100;
        baseCOP *= (0.7 + 0.5 * compressorLoad);
        
        // Add realistic noise
        baseCOP += (Math.random() - 0.5) * 0.3;
        
        return Math.max(3.2, Math.min(4.8, baseCOP));
    }
    
    calculateEvaporatorTemp() {
        const baseTemp = 12;
        const time = Date.now() / 1000;
        
        const loadVariation = Math.sin(time / 600) * 4;
        const compressorEffect = (this.controls.compressorSpeed - 70) * 0.08;
        const ambientEffect = Math.sin(time / 3600) * 2;
        
        let temp = baseTemp + loadVariation + compressorEffect + ambientEffect;
        temp += (Math.random() - 0.5) * 1.5;
        
        return Math.max(5, Math.min(20, temp));
    }
    
    calculateCondenserTemp() {
        const baseTemp = 47;
        const time = Date.now() / 1000;
        
        const fanEffect = (80 - this.controls.fanSpeed) * 0.15;
        const compressorEffect = (this.controls.compressorSpeed - 70) * 0.12;
        const ambientEffect = Math.sin(time / 3600) * 3;
        
        let temp = baseTemp + fanEffect + compressorEffect + ambientEffect;
        temp += (Math.random() - 0.5) * 2;
        
        return Math.max(40, Math.min(55, temp));
    }
    
    calculateAmbientTemp() {
        const baseTemp = 20;
        const time = Date.now() / 1000;
        
        const dailyVariation = Math.sin(time / 3600) * 5;
        const randomVariation = (Math.random() - 0.5) * 1;
        
        return Math.max(15, Math.min(25, baseTemp + dailyVariation + randomVariation));
    }
    
    calculateLowPressure() {
        const basePress = 10;
        const evapTemp = this.data.evaporatorTemp[this.data.evaporatorTemp.length - 1] || 12;
        const tempEffect = (evapTemp - 12) * 0.2;
        const speedEffect = (this.controls.compressorSpeed - 70) * 0.03;
        
        let pressure = basePress + tempEffect + speedEffect;
        pressure += (Math.random() - 0.5) * 0.8;
        
        return Math.max(8, Math.min(12, pressure));
    }
    
    calculateHighPressure() {
        const basePress = 26;
        const condTemp = this.data.condenserTemp[this.data.condenserTemp.length - 1] || 47;
        const tempEffect = (condTemp - 47) * 0.3;
        const speedEffect = (this.controls.compressorSpeed - 70) * 0.05;
        
        let pressure = basePress + tempEffect + speedEffect;
        pressure += (Math.random() - 0.5) * 1.2;
        
        return Math.max(22, Math.min(30, pressure));
    }
    
    calculatePowerConsumption() {
        const basePower = 6.3;
        const speedFactor = Math.pow(this.controls.compressorSpeed / 100, 2.5);
        const currentCOP = this.data.cop[this.data.cop.length - 1] || 4.2;
        const copFactor = 4.2 / currentCOP;
        
        let power = basePower * speedFactor * copFactor;
        power += (Math.random() - 0.5) * 0.4;
        
        return Math.max(5.8, Math.min(7.2, power));
    }
    
    calculateEfficiency() {
        const currentCOP = this.data.cop[this.data.cop.length - 1] || 4.2;
        const targetCOP = 4.2;
        const loadFactor = this.controls.compressorSpeed / 100;
        
        let efficiency = (currentCOP / targetCOP) * 85 * (0.7 + 0.3 * loadFactor);
        efficiency += (Math.random() - 0.5) * 4;
        
        return Math.max(75, Math.min(95, efficiency));
    }
    
    getGaugeColor(value, min, max) {
        const range = max - min;
        const normalizedValue = (value - min) / range;
        
        if (normalizedValue < 0.3) return '#B4413C'; // Red - Low
        if (normalizedValue < 0.7) return '#1FB8CD'; // Teal - Normal
        if (normalizedValue < 0.9) return '#FFC185'; // Orange - High
        return '#DB4545'; // Red - Critical
    }
    
    // Real-time update functions
    generateRealtimeData() {
        const now = new Date();
        
        // Add new data point
        this.data.timestamps.push(now.toLocaleTimeString());
        this.data.cop.push(this.calculateCOP());
        this.data.evaporatorTemp.push(this.calculateEvaporatorTemp());
        this.data.condenserTemp.push(this.calculateCondenserTemp());
        this.data.ambientTemp.push(this.calculateAmbientTemp());
        this.data.lowPressure.push(this.calculateLowPressure());
        this.data.highPressure.push(this.calculateHighPressure());
        this.data.powerConsumption.push(this.calculatePowerConsumption());
        this.data.efficiency.push(this.calculateEfficiency());
        
        // Update gauge values
        this.data.waterFlow = 19.2 + (Math.random() - 0.5) * 2.0;
        this.data.supplyWaterTemp = this.controls.supplyWaterTemp + (Math.random() - 0.5) * 4;
        
        // Keep only last 30 points
        const maxPoints = 30;
        Object.keys(this.data).forEach(key => {
            if (Array.isArray(this.data[key]) && this.data[key].length > maxPoints) {
                this.data[key].shift();
            }
        });
    }
    
    updateMonitoringCharts() {
        if (this.currentPage !== 'monitoring') return;
        
        // Update COP chart
        if (this.charts.copChart && !this.charts.copChart.destroyed) {
            this.charts.copChart.data.labels = [...this.data.timestamps];
            this.charts.copChart.data.datasets[0].data = [...this.data.cop];
            this.charts.copChart.data.datasets[1].data = Array(this.data.cop.length).fill(4.2);
            this.charts.copChart.update('none');
        }
        
        // Update Temperature chart
        if (this.charts.temperatureChart && !this.charts.temperatureChart.destroyed) {
            this.charts.temperatureChart.data.labels = [...this.data.timestamps];
            this.charts.temperatureChart.data.datasets[0].data = [...this.data.evaporatorTemp];
            this.charts.temperatureChart.data.datasets[1].data = [...this.data.condenserTemp];
            this.charts.temperatureChart.data.datasets[2].data = [...this.data.ambientTemp];
            this.charts.temperatureChart.update('none');
        }
        
        // Update Pressure chart
        if (this.charts.pressureChart && !this.charts.pressureChart.destroyed) {
            this.charts.pressureChart.data.labels = [...this.data.timestamps];
            this.charts.pressureChart.data.datasets[0].data = [...this.data.lowPressure];
            this.charts.pressureChart.data.datasets[1].data = [...this.data.highPressure];
            this.charts.pressureChart.update('none');
        }
        
        // Update Power chart
        if (this.charts.powerChart && !this.charts.powerChart.destroyed) {
            this.charts.powerChart.data.labels = [...this.data.timestamps];
            this.charts.powerChart.data.datasets[0].data = [...this.data.powerConsumption];
            this.charts.powerChart.update('none');
        }
        
        // Update Efficiency chart
        if (this.charts.efficiencyChart && !this.charts.efficiencyChart.destroyed) {
            this.charts.efficiencyChart.data.labels = [...this.data.timestamps];
            this.charts.efficiencyChart.data.datasets[0].data = [...this.data.efficiency];
            this.charts.efficiencyChart.data.datasets[1].data = Array(this.data.efficiency.length).fill(85);
            this.charts.efficiencyChart.update('none');
        }
        
        // Update gauges
        this.updateGauges();
    }
    
    updateGauges() {
        // Update flow gauge
        if (this.charts.waterFlowGauge && !this.charts.waterFlowGauge.destroyed) {
            const flowPercentage = ((this.data.waterFlow - 15) / (25 - 15)) * 100;
            this.charts.waterFlowGauge.data.datasets[0].data = [flowPercentage, 100 - flowPercentage];
            this.charts.waterFlowGauge.data.datasets[0].backgroundColor[0] = this.getGaugeColor(this.data.waterFlow, 15, 25);
            this.charts.waterFlowGauge.update('none');
        }
        
        // Update temperature gauge
        if (this.charts.waterTempGauge && !this.charts.waterTempGauge.destroyed) {
            const tempPercentage = ((this.data.supplyWaterTemp - 35) / (60 - 35)) * 100;
            this.charts.waterTempGauge.data.datasets[0].data = [tempPercentage, 100 - tempPercentage];
            this.charts.waterTempGauge.data.datasets[0].backgroundColor[0] = this.getGaugeColor(this.data.supplyWaterTemp, 35, 60);
            this.charts.waterTempGauge.update('none');
        }
        
        // Update gauge value displays
        const flowValue = document.getElementById('flow-value');
        const tempValue = document.getElementById('temp-value');
        
        if (flowValue) flowValue.textContent = this.data.waterFlow.toFixed(1) + ' GPM';
        if (tempValue) tempValue.textContent = this.data.supplyWaterTemp.toFixed(1) + '°C';
    }
    
    updateKPIs() {
        const currentCOP = this.data.cop[this.data.cop.length - 1] || 4.2;
        const currentPower = this.data.powerConsumption[this.data.powerConsumption.length - 1] || 6.3;
        const currentEfficiency = this.data.efficiency[this.data.efficiency.length - 1] || 85;
        const uptime = 98.2 + (Math.random() - 0.5) * 1.6;
        
        const kpiCop = document.getElementById('kpi-cop');
        const kpiPower = document.getElementById('kpi-power');
        const kpiEfficiency = document.getElementById('kpi-efficiency');
        const kpiUptime = document.getElementById('kpi-uptime');
        
        if (kpiCop) kpiCop.textContent = currentCOP.toFixed(1);
        if (kpiPower) kpiPower.textContent = currentPower.toFixed(1);
        if (kpiEfficiency) kpiEfficiency.textContent = Math.round(currentEfficiency);
        if (kpiUptime) kpiUptime.textContent = uptime.toFixed(1);
    }
    
    updateSystemStatus() {
        // System status updates
    }
    
    updateControlPanel() {
        // Control panel updates
    }
    
    updateAnalytics() {
        // Analytics updates
    }
    
    updateFaultDetection() {
        // Fault detection updates
    }
    
    startRealTimeUpdates() {
        console.log('🚀 Starting real-time updates...');
        
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
        }
        
        this.updateInterval = setInterval(() => {
            this.generateRealtimeData();
            
            switch (this.currentPage) {
                case 'dashboard':
                    this.updateKPIs();
                    break;
                case 'monitoring':
                    this.updateMonitoringCharts();
                    break;
                case 'status':
                    this.updateSystemStatus();
                    break;
            }
        }, this.refreshRate);
        
        console.log(`✅ Updates running every ${this.refreshRate}ms`);
    }
}

// Initialize the application
console.log('🌟 Heat Pump Dashboard - Bulletproof Version Loading...');
new HeatPumpDigitalTwin();