import React, { useState, useCallback } from 'react';
import { GoogleMap, useJsApiLoader, Marker, Circle, InfoWindow } from '@react-google-maps/api';
import { AlertTriangle, Radio } from 'lucide-react';

const containerStyle = {
    width: '100%',
    height: '100%'
};

// Bandipur National Park
const center = {
    lat: 11.6609,
    lng: 76.6117
};

const mapOptions = {
    mapTypeId: 'satellite',
    disableDefaultUI: true,
    zoomControl: false,
    streetViewControl: false,
    mapTypeControl: false,
    fullscreenControl: false,
    styles: [
        {
            featureType: "all",
            elementType: "labels.text.fill",
            stylers: [{ color: "#ffffff" }]
        },
        {
            featureType: "all",
            elementType: "labels.text.stroke",
            stylers: [{ color: "#000000" }, { lightness: 13 }]
        }
    ]
};

const GISMap = ({ activeAlerts, onRespond, focusedLocation, onToggleMinimize, isMinimized }) => {
    const { isLoaded } = useJsApiLoader({
        id: 'google-map-script',
        googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY
    });

    const [map, setMap] = useState(null);
    const [selectedAlert, setSelectedAlert] = useState(null);
    const [zoomLevel, setZoomLevel] = useState(13);

    const onLoad = useCallback(function callback(map) {
        setMap(map);
        if (map && typeof map.getZoom === 'function') {
            setZoomLevel(map.getZoom()); // Initialize zoomLevel when map loads
        }
    }, []);

    const onUnmount = useCallback(function callback(map) {
        setMap(null);
    }, []);

    const handleZoomChanged = useCallback(() => {
        if (map) {
            setZoomLevel(map.getZoom());
        }
    }, [map]);





    // Handle Focus Location Change
    React.useEffect(() => {
        if (map && focusedLocation) {
            map.panTo({ lat: focusedLocation.lat, lng: focusedLocation.lng });
            map.setZoom(16); // Zoom in closer
        }
    }, [map, focusedLocation]);

    if (!isLoaded) {
        return (
            <div className="w-full h-full bg-black flex items-center justify-center text-white/50">
                <div className="flex flex-col items-center gap-2">
                    <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                    <span className="text-xs">Loading Satellite Feed...</span>
                </div>
            </div>
        );
    }



    return (
        <div className="w-full h-full min-h-[200px] bg-black relative group">
            <GoogleMap
                mapContainerStyle={containerStyle}
                center={center}
                zoom={13}
                onLoad={onLoad}
                onUnmount={onUnmount}
                options={mapOptions}
                onZoomChanged={handleZoomChanged}
            >
                {/* Pulse Effects (Circles) */}
                {activeAlerts.map((alert) => (
                    <Circle
                        key={`circle-${alert.id}`}
                        center={{ lat: alert.location.lat, lng: alert.location.lng }}
                        radius={300}
                        options={{
                            fillColor: '#ef4444',
                            fillOpacity: 0.2,
                            strokeColor: '#ef4444',
                            strokeOpacity: 0.5,
                            strokeWeight: 2,
                        }}
                    />
                ))}

                {/* Solid Red Circle Markers */}
                {activeAlerts.map((alert) => (
                    <Circle
                        key={`marker-circle-${alert.id}`}
                        center={{ lat: alert.location.lat, lng: alert.location.lng }}
                        radius={60}
                        onClick={() => setSelectedAlert(alert)}
                        options={{
                            fillColor: '#ef4444',
                            fillOpacity: 1,
                            strokeColor: '#ffffff',
                            strokeWeight: 2,
                            clickable: true,
                        }}
                    />
                ))}

                {/* Info Window for Selected Alert */}
                {selectedAlert && (
                    <InfoWindow
                        position={{ lat: selectedAlert.location.lat, lng: selectedAlert.location.lng }}
                        onCloseClick={() => setSelectedAlert(null)}
                    >
                        <div className="p-1 min-w-[200px] text-black">
                            <div className="flex items-center gap-2 mb-2 text-red-600 font-bold">
                                <AlertTriangle size={16} />
                                <span>{selectedAlert.source} Alert</span>
                            </div>
                            <p className="text-sm font-medium mb-1">{selectedAlert.description}</p>
                            <p className="text-xs text-gray-600 mb-2">{new Date(selectedAlert.timestamp).toLocaleTimeString()}</p>
                            <button
                                onClick={() => {
                                    onRespond(selectedAlert.id);
                                    setSelectedAlert(null);
                                }}
                                className="w-full bg-red-600 text-white text-xs py-1.5 px-2 rounded hover:bg-red-700 font-medium transition-colors"
                            >
                                Dispatch Team
                            </button>
                        </div>
                    </InfoWindow>
                )}


            </GoogleMap>

            {/* Map Overlay Controls */}
            <div className="absolute bottom-4 right-4 z-[400] flex flex-col gap-2">
                <button
                    onClick={onToggleMinimize}
                    className="bg-surface/80 backdrop-blur p-2 rounded-lg border border-white/10 text-text hover:bg-surface transition-colors"
                    title={isMinimized ? "Maximize Map" : "Minimize Map"}
                >
                    {isMinimized ? (
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" /></svg>
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3" /></svg>
                    )}
                </button>
                <button className="bg-surface/80 backdrop-blur p-2 rounded-lg border border-white/10 text-text hover:bg-surface transition-colors">
                    <Radio size={20} />
                </button>
            </div>
        </div>
    );
};

export default React.memo(GISMap);
