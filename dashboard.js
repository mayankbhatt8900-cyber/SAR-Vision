/**
 * SAR-Vision Disaster Response Drone Dashboard
 * Interactive JavaScript functionality with simulation features
 */

class SarVisionDashboard {
    constructor() {
        this.cards = document.querySelectorAll('.dashboard-card');
        this.gpsUpdateInterval = null;
        this.solarChargeInterval = null;
        this.ecoStatsInterval = null;
        this.disasterAlertsInterval = null;
        this.missionCount = 0;
        this.batteryPercentage = 45;
        this.isCharging = false;
        
        // GPS coordinates for simulation (starting in NYC area)
        this.gpsCoords = {
            lat: 40.7128,
            lng: -74.0060,
            alt: 150
        };

        // Eco stats tracking
        this.ecoStats = {
            co2Saved: 45,
            rescueEfficiency: 92
        };

        // Disaster alerts data
        this.alertTypes = [
            { type: 'earthquake', emoji: '🌍', name: 'Earthquake', color: 'earthquake' },
            { type: 'flood', emoji: '🌊', name: 'Flood Warning', color: 'flood' },
            { type: 'fire', emoji: '🔥', name: 'Wildfire', color: 'fire' },
            { type: 'storm', emoji: '⛈️', name: 'Storm Alert', color: 'fire' },
            { type: 'landslide', emoji: '🏔️', name: 'Landslide', color: 'earthquake' },
            { type: 'tornado', emoji: '🌪️', name: 'Tornado', color: 'flood' }
        ];

        this.locations = [
            'Sector 7-Alpha', 'Zone Beta-3', 'District Gamma', 'Area Delta-5', 
            'Region Echo', 'Quadrant Zulu', 'Sector Theta-2', 'Zone Kappa',
            'District Omega', 'Area Sigma-7', 'Region Lambda', 'Sector Phi-4'
        ];

        this.activeAlerts = [];
        
        this.init();
    }

    init() {
        this.setupCardInteractions();
        this.setupKeyboardNavigation();
        this.startStatusUpdates();
        this.animateOnScroll();
        this.startGPSUpdates();
        this.updateBatteryDisplay();
        this.startEcoStatsUpdates();
        this.initializeDisasterAlerts();
        this.startDisasterAlertsUpdates();
        
        // Make dashboard globally accessible for onclick handlers
        window.dashboard = this;
    }

    /**
     * Setup card click and hover interactions
     */
    setupCardInteractions() {
        this.cards.forEach(card => {
            // Add click event listener
            card.addEventListener('click', (e) => {
                // Don't trigger card click if a button was clicked
                if (e.target.closest('.action-btn')) {
                    return;
                }
                this.handleCardClick(card);
            });

            // Add keyboard support
            card.setAttribute('tabindex', '0');
            card.setAttribute('role', 'button');
            
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    if (!e.target.closest('.action-btn')) {
                        this.handleCardClick(card);
                    }
                }
            });

            // Enhanced hover effects
            card.addEventListener('mouseenter', () => {
                this.handleCardHover(card, true);
            });

            card.addEventListener('mouseleave', () => {
                this.handleCardHover(card, false);
            });
        });
    }

    /**
     * Handle card click events
     */
    handleCardClick(card) {
        const feature = card.dataset.feature;
        
        // Add click animation
        card.style.transform = 'scale(0.98)';
        setTimeout(() => {
            card.style.transform = '';
        }, 150);

        // Show drone POV modal for specific features
        if (feature === 'fire') {
            const modal = new bootstrap.Modal(document.getElementById('fireDetectionModal'));
            modal.show();
        } else if (feature === 'human') {
            const modal = new bootstrap.Modal(document.getElementById('humanDetectionModal'));
            modal.show();
        } else if (feature === 'camera') {
            const modal = new bootstrap.Modal(document.getElementById('cameraFeedModal'));
            modal.show();
        } else {
            // Show feature-specific alert for other cards
            this.showFeatureInfo(feature);
        }
    }

    /**
     * Handle card hover states
     */
    handleCardHover(card, isHovering) {
        const icon = card.querySelector('.card-icon i');
        
        if (isHovering) {
            // Add subtle rotation to icon on hover
            icon.style.transform = 'rotate(10deg) scale(1.1)';
            
            // Update ARIA label for screen readers
            card.setAttribute('aria-label', `${card.querySelector('.card-title').textContent} - Click to view details`);
        } else {
            icon.style.transform = '';
        }
    }

    /**
     * Show feature information
     */
    showFeatureInfo(feature) {
        const featureMessages = {
            fire: 'Fire Detection System: Monitoring thermal signatures and smoke patterns across the operational area.',
            human: 'Human Detection System: AI-powered detection of human heat signatures and movement patterns.',
            gps: `GPS Tracking System: Current position - Lat: ${this.gpsCoords.lat.toFixed(4)}, Lng: ${this.gpsCoords.lng.toFixed(4)}, Alt: ${this.gpsCoords.alt}m`,
            aid: 'Aid Drop System: Emergency supply deployment mechanism ready for activation.',
            camera: 'Live Camera Feed: High-definition streaming from drone-mounted cameras.',
            mission: `Mission Control: Currently tracking ${this.missionCount} active missions.`,
            solar: `Solar Power System: Battery at ${this.batteryPercentage}% charge. ${this.isCharging ? 'Currently charging.' : 'Ready to charge.'}`,
            eco: `Eco Impact System: CO₂ Saved: ${this.ecoStats.co2Saved} kg, Rescue Efficiency: ${this.ecoStats.rescueEfficiency}%`,
            alerts: `Disaster Alert System: Currently monitoring ${this.activeAlerts.length} active alerts across operational zones.`
        };

        const message = featureMessages[feature] || 'Feature information not available.';
        
        // Create and show custom notification
        this.showNotification(message, feature);
    }

    /**
     * Start GPS coordinate updates every 2 seconds
     */
    startGPSUpdates() {
        this.gpsUpdateInterval = setInterval(() => {
            this.updateGPSCoordinates();
        }, 2000);
    }

    /**
     * Update GPS coordinates with random values
     */
    updateGPSCoordinates() {
        // Generate small random changes to simulate drone movement
        const latChange = (Math.random() - 0.5) * 0.001; // Small latitude change
        const lngChange = (Math.random() - 0.5) * 0.001; // Small longitude change
        const altChange = (Math.random() - 0.5) * 10; // Altitude change ±5m
        
        this.gpsCoords.lat += latChange;
        this.gpsCoords.lng += lngChange;
        this.gpsCoords.alt = Math.max(50, Math.min(300, this.gpsCoords.alt + altChange)); // Keep altitude between 50-300m
        
        // Update the display
        document.getElementById('latitude').textContent = this.gpsCoords.lat.toFixed(4);
        document.getElementById('longitude').textContent = this.gpsCoords.lng.toFixed(4);
        document.getElementById('altitude').textContent = Math.round(this.gpsCoords.alt) + 'm';
    }

    /**
     * Deploy aid drop with random coordinates alert
     */
    deployAidDrop() {
        // Generate random coordinates for aid drop
        const dropLat = this.gpsCoords.lat + (Math.random() - 0.5) * 0.01;
        const dropLng = this.gpsCoords.lng + (Math.random() - 0.5) * 0.01;
        
        const message = `Aid Drop Deployed Successfully!\n\nDrop Location:\nLatitude: ${dropLat.toFixed(4)}\nLongitude: ${dropLng.toFixed(4)}\nEstimated Impact: 30 seconds\n\nSupplies: Medical Kit, Water, Emergency Rations`;
        
        this.showNotification(message, 'aid', true);
        
        // Add visual feedback to button
        const btn = document.querySelector('.aid-drop-btn');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check"></i> Deployed!';
        btn.style.background = 'linear-gradient(135deg, #16a34a, #15803d)';
        
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = '';
        }, 3000);
    }

    /**
     * Add mission log with timestamp
     */
    addMissionLog() {
        this.missionCount++;
        
        // Generate fake mission data
        const missionTypes = ['Search & Rescue', 'Fire Surveillance', 'Medical Supply Drop', 'Area Survey', 'Emergency Response'];
        const locations = ['Sector Alpha', 'Zone Beta', 'District Gamma', 'Area Delta', 'Region Echo'];
        
        const missionType = missionTypes[Math.floor(Math.random() * missionTypes.length)];
        const location = locations[Math.floor(Math.random() * locations.length)];
        const timestamp = new Date().toLocaleTimeString();
        
        const message = `Mission Log #${this.missionCount} Added\n\nType: ${missionType}\nLocation: ${location}\nTime: ${timestamp}\nStatus: Active\nPriority: High`;
        
        this.showNotification(message, 'mission', true);
        
        // Update mission counter
        document.getElementById('mission-count').textContent = `Missions: ${this.missionCount}`;
        
        // Add visual feedback to button
        const btn = document.querySelector('.mission-log-btn');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check"></i> Added!';
        btn.style.background = 'linear-gradient(135deg, #16a34a, #15803d)';
        
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = '';
        }, 2000);
    }

    /**
     * Toggle solar charging
     */
    toggleSolarCharge() {
        const btn = document.getElementById('solar-btn');
        const statusText = document.querySelector('.solar-power .status-text');
        const statusIndicator = document.querySelector('.solar-power .status-indicator');
        
        if (this.isCharging) {
            // Stop charging
            this.isCharging = false;
            clearInterval(this.solarChargeInterval);
            btn.innerHTML = '<i class="fas fa-sun"></i> Start Charging';
            statusText.textContent = 'Solar Ready';
            statusIndicator.className = 'status-indicator status-standby';
            document.body.classList.remove('solar-charging');
        } else {
            // Start charging
            this.isCharging = true;
            btn.innerHTML = '<i class="fas fa-battery-three-quarters"></i> Stop Charging';
            statusText.textContent = 'Charging Active';
            statusIndicator.className = 'status-indicator status-active';
            document.body.classList.add('solar-charging');
            
            // Start charging interval - increase battery by 1% every 2 seconds
            this.solarChargeInterval = setInterval(() => {
                if (this.batteryPercentage < 100) {
                    this.batteryPercentage = Math.min(100, this.batteryPercentage + 1);
                    this.updateBatteryDisplay();
                } else {
                    // Battery full, stop charging
                    this.toggleSolarCharge();
                    this.showNotification('Battery fully charged! Solar charging stopped.', 'solar');
                }
            }, 2000);
        }
    }

    /**
     * Start eco stats updates every 4 seconds
     */
    startEcoStatsUpdates() {
        this.ecoStatsInterval = setInterval(() => {
            this.updateEcoStats();
        }, 4000);
    }

    /**
     * Update eco stats with random values
     */
    updateEcoStats() {
        // Generate random CO₂ saved (0-100 kg)
        const newCO2 = Math.floor(Math.random() * 101);
        
        // Generate random rescue efficiency (80-100%)
        const newEfficiency = Math.floor(Math.random() * 21) + 80;
        
        // Update values
        this.ecoStats.co2Saved = newCO2;
        this.ecoStats.rescueEfficiency = newEfficiency;
        
        // Update display with animation
        const co2Element = document.getElementById('co2-saved');
        const efficiencyElement = document.getElementById('rescue-efficiency');
        
        if (co2Element && efficiencyElement) {
            // Add update animation
            co2Element.parentElement.parentElement.classList.add('stat-updating');
            efficiencyElement.parentElement.parentElement.classList.add('stat-updating');
            
            // Update values
            co2Element.textContent = `${newCO2} kg`;
            efficiencyElement.textContent = `${newEfficiency}%`;
            
            // Remove animation class after animation completes
            setTimeout(() => {
                co2Element.parentElement.parentElement.classList.remove('stat-updating');
                efficiencyElement.parentElement.parentElement.classList.remove('stat-updating');
            }, 500);
        }
    }

    /**
     * Initialize disaster alerts with initial data
     */
    initializeDisasterAlerts() {
        // Generate 3 initial alerts
        this.activeAlerts = [
            {
                id: 1,
                type: this.alertTypes[0], // Earthquake
                location: this.locations[0],
                timestamp: Date.now()
            },
            {
                id: 2,
                type: this.alertTypes[1], // Flood
                location: this.locations[1],
                timestamp: Date.now()
            },
            {
                id: 3,
                type: this.alertTypes[2], // Fire
                location: this.locations[2],
                timestamp: Date.now()
            }
        ];
        
        this.updateDisasterAlertsDisplay();
    }

    /**
     * Start disaster alerts updates every 8 seconds
     */
    startDisasterAlertsUpdates() {
        this.disasterAlertsInterval = setInterval(() => {
            this.updateDisasterAlerts();
        }, 8000);
    }

    /**
     * Update disaster alerts - randomly add/remove alerts
     */
    updateDisasterAlerts() {
        const action = Math.random();
        
        if (action < 0.3 && this.activeAlerts.length > 1) {
            // Remove an alert (30% chance, minimum 1 alert)
            const randomIndex = Math.floor(Math.random() * this.activeAlerts.length);
            this.activeAlerts.splice(randomIndex, 1);
        } else if (action > 0.7 && this.activeAlerts.length < 6) {
            // Add a new alert (30% chance, maximum 6 alerts)
            const randomType = this.alertTypes[Math.floor(Math.random() * this.alertTypes.length)];
            const randomLocation = this.locations[Math.floor(Math.random() * this.locations.length)];
            
            // Ensure location isn't already used
            const usedLocations = this.activeAlerts.map(alert => alert.location);
            const availableLocations = this.locations.filter(loc => !usedLocations.includes(loc));
            
            if (availableLocations.length > 0) {
                const newAlert = {
                    id: Date.now(),
                    type: randomType,
                    location: availableLocations[Math.floor(Math.random() * availableLocations.length)],
                    timestamp: Date.now()
                };
                
                this.activeAlerts.push(newAlert);
            }
        }
        
        this.updateDisasterAlertsDisplay();
    }

    /**
     * Update disaster alerts display
     */
    updateDisasterAlertsDisplay() {
        const alertsList = document.getElementById('disaster-alerts');
        const alertCount = document.getElementById('alert-count');
        
        if (alertsList && alertCount) {
            // Clear current alerts
            alertsList.innerHTML = '';
            
            // Add each active alert
            this.activeAlerts.forEach(alert => {
                const alertElement = document.createElement('div');
                alertElement.className = 'alert-item';
                alertElement.innerHTML = `
                    <span class="alert-type ${alert.type.color}">
                        ${alert.type.emoji} ${alert.type.name}
                    </span>
                    <span class="alert-location">${alert.location}</span>
                `;
                alertsList.appendChild(alertElement);
            });
            
            // Update count
            alertCount.textContent = `${this.activeAlerts.length} Active Alert${this.activeAlerts.length !== 1 ? 's' : ''}`;
        }
    }

    /**
     * Update battery display
     */
    updateBatteryDisplay() {
        const percentageElement = document.getElementById('battery-percentage');
        const fillElement = document.getElementById('battery-fill');
        const batteryDisplay = document.querySelector('.battery-display');
        
        percentageElement.textContent = Math.round(this.batteryPercentage);
        fillElement.style.width = this.batteryPercentage + '%';
        
        // Update battery color based on percentage
        batteryDisplay.className = 'battery-display';
        if (this.batteryPercentage <= 25) {
            batteryDisplay.classList.add('battery-low');
        } else if (this.batteryPercentage <= 60) {
            batteryDisplay.classList.add('battery-medium');
        } else {
            batteryDisplay.classList.add('battery-high');
        }
    }

    /**
     * Show custom notification
     */
    showNotification(message, type, isLarge = false) {
        // Remove existing notifications
        const existingNotification = document.querySelector('.sarvision-notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        // Create notification element
        const notification = document.createElement('div');
        notification.className = `sarvision-notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-info-circle"></i>
                <div class="notification-text">
                    <pre>${message}</pre>
                </div>
                <button class="notification-close" aria-label="Close notification">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;

        // Add notification styles
        const baseStyle = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: white;
            padding: 1rem 1.5rem;
            border-radius: 12px;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
            border-left: 4px solid var(--secondary-blue);
            z-index: 1000;
            animation: slideInRight 0.3s ease-out;
            font-size: 0.9rem;
            line-height: 1.4;
        `;
        
        const sizeStyle = isLarge ? 'max-width: 450px;' : 'max-width: 350px;';
        notification.style.cssText = baseStyle + sizeStyle;

        // Add to DOM
        document.body.appendChild(notification);

        // Setup close button
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.style.animation = 'slideOutRight 0.3s ease-in forwards';
            setTimeout(() => notification.remove(), 300);
        });

        // Auto-remove after duration based on message length
        const duration = isLarge ? 8000 : 5000;
        setTimeout(() => {
            if (document.body.contains(notification)) {
                notification.style.animation = 'slideOutRight 0.3s ease-in forwards';
                setTimeout(() => notification.remove(), 300);
            }
        }, duration);
    }

    /**
     * Setup keyboard navigation
     */
    setupKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            // ESC key to close notifications
            if (e.key === 'Escape') {
                const notification = document.querySelector('.sarvision-notification');
                if (notification) {
                    notification.querySelector('.notification-close').click();
                }
            }
        });
    }

    /**
     * Start status indicator updates
     */
    startStatusUpdates() {
        const statusIndicators = document.querySelectorAll('.status-indicator');
        
        // Simulate real-time status updates
        setInterval(() => {
            statusIndicators.forEach(indicator => {
                // Add a subtle pulse effect variation
                indicator.style.animationDuration = `${1.5 + Math.random()}s`;
            });
        }, 3000);
    }

    /**
     * Animate cards when they come into view
     */
    animateOnScroll() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Initially hide cards for animation
        this.cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
            observer.observe(card);
        });
    }

    /**
     * Cleanup intervals when needed
     */
    destroy() {
        if (this.gpsUpdateInterval) {
            clearInterval(this.gpsUpdateInterval);
        }
        if (this.solarChargeInterval) {
            clearInterval(this.solarChargeInterval);
        }
        if (this.ecoStatsInterval) {
            clearInterval(this.ecoStatsInterval);
        }
        if (this.disasterAlertsInterval) {
            clearInterval(this.disasterAlertsInterval);
        }
    }
}

// Utility function to add custom CSS animations
function addCustomAnimations() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
        
        .notification-content {
            display: flex;
            align-items: flex-start;
            gap: 12px;
        }
        
        .notification-text pre {
            margin: 0;
            font-family: inherit;
            white-space: pre-wrap;
            word-wrap: break-word;
        }
        
        .notification-close {
            background: none;
            border: none;
            cursor: pointer;
            color: #6b7280;
            font-size: 1.1rem;
            padding: 4px;
            border-radius: 4px;
            transition: background-color 0.2s ease;
            margin-left: auto;
            flex-shrink: 0;
        }
        
        .notification-close:hover {
            background-color: #f3f4f6;
            color: #374151;
        }
    `;
    document.head.appendChild(style);
}

// Initialize the dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    addCustomAnimations();
    new SarVisionDashboard();
    
    console.log('🚁 SAR-Vision Dashboard initialized successfully');
    console.log('🔥 Emergency Response Systems Online');
    console.log('🛰️ GPS Tracking Active');
    console.log('⚡ Solar Power System Ready');
    console.log('📋 Mission Control Operational');
    console.log('🌱 Eco Impact Meter Active');
    console.log('⚠️ Disaster Alert System Monitoring');
});

// Add global error handling
window.addEventListener('error', (e) => {
    console.error('Dashboard Error:', e.error);
});

// Performance monitoring
window.addEventListener('load', () => {
    const loadTime = performance.now();
    console.log(`⚡ Dashboard loaded in ${Math.round(loadTime)}ms`);
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (window.dashboard) {
        window.dashboard.destroy();
    }
});