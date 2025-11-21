import React, { useState } from 'react';
import DashboardLayout from './components/DashboardLayout';
import RangerAction from './components/Ranger/RangerAction';

function App() {
    // Global state for the dashboard
    const [activeAlerts, setActiveAlerts] = useState([
        {
            id: 1,
            timestamp: new Date().toISOString(),
            location: { lat: 11.6609, lng: 76.6117 }, // Bandipur Core
            source: 'Acoustic',
            confidence: 0.92,
            status: 'PENDING',
            description: 'Gunshot Detected'
        },
        {
            id: 2,
            timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(), // 5 mins ago
            location: { lat: 11.6680, lng: 76.6250 }, // Near Moyar River
            source: 'Thermal',
            confidence: 0.88,
            status: 'PENDING',
            description: 'Human Presence Detected'
        },
        {
            id: 3,
            timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(), // 15 mins ago
            location: { lat: 11.6550, lng: 76.6000 }, // Gopalaswamy Betta area
            source: 'Motion',
            confidence: 0.75,
            status: 'PENDING',
            description: 'Vehicle Intrusion'
        },
        {
            id: 4,
            timestamp: new Date().toISOString(),
            location: { lat: 11.6400, lng: 76.6200 }, // Deep Forest
            source: 'Satellite',
            confidence: 0.95,
            status: 'PENDING',
            description: 'Forest Fire Detected'
        }
    ]);

    const [selectedAlertId, setSelectedAlertId] = useState(null);
    const [focusedLocation, setFocusedLocation] = useState(null);

    const handleRespond = (alertId) => {
        setSelectedAlertId(alertId);
    };

    const handleCloseModal = () => {
        setSelectedAlertId(null);
    };

    const handleConfirmResponse = (alertId) => {
        // Remove the alert from the active list (or mark as resolved)
        setActiveAlerts(prev => prev.filter(a => a.id !== alertId));
    };

    const handleFocusAlert = (location) => {
        setFocusedLocation(location);
    };

    const selectedAlert = activeAlerts.find(a => a.id === selectedAlertId);

    return (
        <>
            <DashboardLayout
                activeAlerts={activeAlerts}
                onRespond={handleRespond}
                onFocusAlert={handleFocusAlert}
                focusedLocation={focusedLocation}
            />
            {selectedAlert && (
                <RangerAction
                    alert={selectedAlert}
                    onClose={handleCloseModal}
                    onConfirm={handleConfirmResponse}
                />
            )}
        </>
    );
}

export default App;
