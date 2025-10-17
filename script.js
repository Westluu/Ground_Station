// Ground Station AWIPS Data Handler
class GroundStation {
    constructor() {
        this.isConnected = false;
        this.websocket = null;
        this.canvas = document.getElementById('satellite-canvas');
        this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
        this.zoomLevel = 1;
        this.imageData = null;

        this.initializeElements();
        this.attachEventListeners();
        this.startSimulation();
    }

    initializeElements() {
        this.elements = {
            // Status elements
            connectionStatus: document.getElementById('connection-status'),
            lastUpdate: document.getElementById('last-update'),

            // Data elements
            productType: document.getElementById('product-type'),
            channel: document.getElementById('channel'),
            resolution: document.getElementById('resolution'),
            timestamp: document.getElementById('timestamp'),
            satelliteName: document.getElementById('satellite-name'),
            coverage: document.getElementById('coverage'),

            // Telemetry elements
            signalStrength: document.getElementById('signal-strength'),
            signalValue: document.getElementById('signal-value'),
            dataRate: document.getElementById('data-rate'),
            packetLoss: document.getElementById('packet-loss'),
            bufferStatus: document.getElementById('buffer-status'),
            bufferValue: document.getElementById('buffer-value'),

            // Coordinates
            latDisplay: document.getElementById('lat-display'),
            lonDisplay: document.getElementById('lon-display'),

            // Log
            activityLog: document.getElementById('activity-log'),

            // Controls
            connectBtn: document.getElementById('connect-btn'),
            disconnectBtn: document.getElementById('disconnect-btn'),
            channelSelect: document.getElementById('channel-select'),
            clearLogBtn: document.getElementById('clear-log'),
            zoomInBtn: document.getElementById('zoom-in'),
            zoomOutBtn: document.getElementById('zoom-out'),
            resetViewBtn: document.getElementById('reset-view')
        };
    }

    attachEventListeners() {
        this.elements.connectBtn.addEventListener('click', () => this.connect());
        this.elements.disconnectBtn.addEventListener('click', () => this.disconnect());
        this.elements.clearLogBtn.addEventListener('click', () => this.clearLog());
        this.elements.zoomInBtn.addEventListener('click', () => this.zoom(1.2));
        this.elements.zoomOutBtn.addEventListener('click', () => this.zoom(0.8));
        this.elements.resetViewBtn.addEventListener('click', () => this.resetView());
        this.elements.channelSelect.addEventListener('change', (e) => this.changeChannel(e.target.value));

        // Canvas mouse tracking
        if (this.canvas) {
            this.canvas.addEventListener('mousemove', (e) => this.updateCoordinates(e));
        }
    }

    connect() {
        if (this.isConnected) return;

        this.logMessage('Initiating connection to AWIPS server...', 'info');

        // Simulate connection delay
        setTimeout(() => {
            this.isConnected = true;
            this.elements.connectionStatus.textContent = 'Connected';
            this.elements.connectionStatus.classList.remove('disconnected');
            this.elements.connectionStatus.classList.add('connected');
            this.elements.connectBtn.disabled = true;
            this.elements.disconnectBtn.disabled = false;

            this.logMessage('Successfully connected to AWIPS server', 'success');
            this.logMessage('Receiving satellite data stream...', 'success');

            // Start receiving data
            this.startDataStream();
        }, 1500);
    }

    disconnect() {
        if (!this.isConnected) return;

        this.isConnected = false;
        this.elements.connectionStatus.textContent = 'Disconnected';
        this.elements.connectionStatus.classList.remove('connected');
        this.elements.connectionStatus.classList.add('disconnected');
        this.elements.connectBtn.disabled = false;
        this.elements.disconnectBtn.disabled = true;

        this.logMessage('Disconnected from AWIPS server', 'warning');
        this.stopDataStream();
    }

    startDataStream() {
        // Initialize with sample data
        this.updateAWIPSData({
            productType: 'GOES-16 ABI',
            channel: 'Band 13 (IR)',
            resolution: '2km',
            satellite: 'GOES-16 East',
            coverage: 'Full Disk'
        });

        // Simulate periodic updates
        this.dataInterval = setInterval(() => {
            if (this.isConnected) {
                this.updateTelemetry();
                this.updateTimestamp();
            }
        }, 2000);

        // Draw initial satellite image
        this.drawSatelliteImage();
    }

    stopDataStream() {
        if (this.dataInterval) {
            clearInterval(this.dataInterval);
            this.dataInterval = null;
        }
    }

    updateAWIPSData(data) {
        this.elements.productType.textContent = data.productType || '--';
        this.elements.channel.textContent = data.channel || '--';
        this.elements.resolution.textContent = data.resolution || '--';
        this.elements.satelliteName.textContent = data.satellite || '--';
        this.elements.coverage.textContent = data.coverage || '--';
        this.updateTimestamp();
    }

    updateTelemetry() {
        // Simulate telemetry data
        const signalStrength = 70 + Math.random() * 25;
        const dataRate = 15 + Math.random() * 5;
        const packetLoss = Math.random() * 2;
        const bufferLevel = 60 + Math.random() * 30;

        this.elements.signalStrength.style.width = `${signalStrength}%`;
        this.elements.signalValue.textContent = `${signalStrength.toFixed(1)} dBm`;

        this.elements.dataRate.textContent = `${dataRate.toFixed(2)} Mbps`;
        this.elements.packetLoss.textContent = `${packetLoss.toFixed(2)}%`;

        this.elements.bufferStatus.style.width = `${bufferLevel}%`;
        this.elements.bufferValue.textContent = `${bufferLevel.toFixed(0)}%`;

        // Log occasional events
        if (Math.random() > 0.9) {
            const events = [
                'Data packet received',
                'Image frame processed',
                'Calibration data updated',
                'Telemetry sync verified'
            ];
            this.logMessage(events[Math.floor(Math.random() * events.length)], 'info');
        }
    }

    updateTimestamp() {
        const now = new Date();
        const timestamp = now.toISOString();
        const displayTime = now.toLocaleTimeString();

        this.elements.timestamp.textContent = timestamp;
        this.elements.lastUpdate.textContent = displayTime;
        this.elements.lastUpdate.classList.remove('disconnected');
        this.elements.lastUpdate.classList.add('connected');
    }

    drawSatelliteImage() {
        if (!this.canvas || !this.ctx) return;

        // Set canvas size
        this.canvas.width = 800;
        this.canvas.height = 600;

        // Create a gradient background to simulate satellite image
        const gradient = this.ctx.createRadialGradient(400, 300, 50, 400, 300, 400);
        gradient.addColorStop(0, '#ffffff');
        gradient.addColorStop(0.3, '#ccddff');
        gradient.addColorStop(0.6, '#4488ff');
        gradient.addColorStop(0.8, '#2244aa');
        gradient.addColorStop(1, '#001133');

        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, 800, 600);

        // Draw some cloud-like formations
        this.drawClouds();

        // Draw grid overlay
        this.drawGrid();
    }

    drawClouds() {
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';

        for (let i = 0; i < 20; i++) {
            const x = Math.random() * 800;
            const y = Math.random() * 600;
            const radius = 20 + Math.random() * 60;

            this.ctx.beginPath();
            this.ctx.arc(x, y, radius, 0, Math.PI * 2);
            this.ctx.fill();
        }
    }

    drawGrid() {
        this.ctx.strokeStyle = 'rgba(0, 255, 255, 0.3)';
        this.ctx.lineWidth = 1;

        // Vertical lines
        for (let x = 0; x <= 800; x += 100) {
            this.ctx.beginPath();
            this.ctx.moveTo(x, 0);
            this.ctx.lineTo(x, 600);
            this.ctx.stroke();
        }

        // Horizontal lines
        for (let y = 0; y <= 600; y += 100) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            this.ctx.lineTo(800, y);
            this.ctx.stroke();
        }
    }

    updateCoordinates(event) {
        if (!this.canvas) return;

        const rect = this.canvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        // Convert to approximate lat/lon (simplified calculation)
        const lat = (90 - (y / this.canvas.height) * 180).toFixed(2);
        const lon = ((x / this.canvas.width) * 360 - 180).toFixed(2);

        this.elements.latDisplay.textContent = `Lat: ${lat}°`;
        this.elements.lonDisplay.textContent = `Lon: ${lon}°`;
    }

    zoom(factor) {
        this.zoomLevel *= factor;
        this.zoomLevel = Math.max(0.5, Math.min(this.zoomLevel, 3));

        if (this.canvas) {
            this.canvas.style.transform = `scale(${this.zoomLevel})`;
        }

        this.logMessage(`Zoom level: ${(this.zoomLevel * 100).toFixed(0)}%`, 'info');
    }

    resetView() {
        this.zoomLevel = 1;
        if (this.canvas) {
            this.canvas.style.transform = 'scale(1)';
        }
        this.logMessage('View reset to default', 'info');
    }

    changeChannel(channel) {
        if (!channel) return;

        const channelNames = {
            'vis': 'Visible Light',
            'ir': 'Infrared',
            'wv': 'Water Vapor',
            'rgb': 'RGB Composite'
        };

        this.logMessage(`Switching to ${channelNames[channel]} channel...`, 'info');

        setTimeout(() => {
            this.updateAWIPSData({
                productType: 'GOES-16 ABI',
                channel: channelNames[channel],
                resolution: '2km',
                satellite: 'GOES-16 East',
                coverage: 'Full Disk'
            });

            this.drawSatelliteImage();
            this.logMessage(`Channel switched to ${channelNames[channel]}`, 'success');
        }, 500);
    }

    logMessage(message, type = 'info') {
        const now = new Date();
        const timeStr = now.toLocaleTimeString();

        const entry = document.createElement('div');
        entry.className = `log-entry ${type}`;
        entry.innerHTML = `
            <span class="log-time">${timeStr}</span>
            <span class="log-message">${message}</span>
        `;

        this.elements.activityLog.appendChild(entry);
        this.elements.activityLog.scrollTop = this.elements.activityLog.scrollHeight;

        // Limit log entries
        const entries = this.elements.activityLog.querySelectorAll('.log-entry');
        if (entries.length > 50) {
            entries[0].remove();
        }
    }

    clearLog() {
        this.elements.activityLog.innerHTML = '<div class="log-entry"><span class="log-time">--:--:--</span><span class="log-message">Log cleared</span></div>';
    }

    startSimulation() {
        // Add initial log entries
        this.logMessage('Ground station initialized', 'success');
        this.logMessage('Ready to connect to AWIPS server', 'info');
    }
}

// Initialize the ground station when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const groundStation = new GroundStation();
});
