"use client";

import { useEffect, memo } from "react";
import { MapContainer, TileLayer, CircleMarker, Popup, Circle } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

type SensorData = {
    _id: string;
    location: string;
    lat: number;
    lon: number;
    current_wind_mps: number;
    pressure_hpa?: number;
    wind_direction_deg?: number;
    storm_surge_m: number;
    cyclone_prediction: number;
    estimated_wave_height_m?: number;
    chlorophyll_proxy?: number;
    algal_bloom?: number;
};

const DEMO_DATA: SensorData[] = [
    { _id: "demo1", location: "Mumbai", lat: 19.076, lon: 72.877, current_wind_mps: 12.5, storm_surge_m: 0.8, cyclone_prediction: 4.2 },
    { _id: "demo2", location: "Chennai", lat: 13.082, lon: 80.270, current_wind_mps: 18.3, storm_surge_m: 1.5, cyclone_prediction: 6.8 },
    { _id: "demo3", location: "Kolkata", lat: 22.572, lon: 88.363, current_wind_mps: 8.1, storm_surge_m: 0.3, cyclone_prediction: 2.1 },
    { _id: "demo4", location: "Visakhapatnam", lat: 17.686, lon: 83.218, current_wind_mps: 15.7, storm_surge_m: 1.2, cyclone_prediction: 5.5 },
    { _id: "demo5", location: "Kochi", lat: 9.931, lon: 76.267, current_wind_mps: 6.4, storm_surge_m: 0.2, cyclone_prediction: 1.5 },
    { _id: "demo6", location: "Goa", lat: 15.299, lon: 74.124, current_wind_mps: 10.9, storm_surge_m: 0.6, cyclone_prediction: 3.3 },
    { _id: "demo7", location: "Digha", lat: 21.628, lon: 87.510, current_wind_mps: 22.1, storm_surge_m: 2.1, cyclone_prediction: 7.9 },
    { _id: "demo8", location: "Dwarka", lat: 22.238, lon: 68.967, current_wind_mps: 9.2, storm_surge_m: 0.4, cyclone_prediction: 2.8 },
    { _id: "demo9", location: "Paradip", lat: 20.316, lon: 86.611, current_wind_mps: 19.8, storm_surge_m: 1.8, cyclone_prediction: 7.2 },
    { _id: "demo10", location: "Tuticorin", lat: 8.764, lon: 78.134, current_wind_mps: 7.8, storm_surge_m: 0.3, cyclone_prediction: 1.9 },
];

function getRiskLabel(cyclone: number): { label: string; color: string; bg: string } {
    if (cyclone > 7.0) return { label: "EXTREME", color: "#dc2626", bg: "rgba(220,38,38,0.15)" };
    if (cyclone > 5.0) return { label: "HIGH", color: "#ef4444", bg: "rgba(239,68,68,0.12)" };
    if (cyclone > 3.0) return { label: "ELEVATED", color: "#eab308", bg: "rgba(234,179,8,0.10)" };
    return { label: "LOW", color: "#10b981", bg: "rgba(16,185,129,0.08)" };
}

function getWindDescription(wind: number): string {
    if (wind > 20) return "Hurricane force";
    if (wind > 15) return "Strong gale";
    if (wind > 10) return "Moderate wind";
    if (wind > 5) return "Light breeze";
    return "Calm";
}

function getSurgeDescription(surge: number): string {
    if (surge > 2.0) return "Major flooding risk";
    if (surge > 1.0) return "Significant surge";
    if (surge > 0.5) return "Minor surge";
    return "Normal levels";
}

function getSafetyAdvice(cyclone: number, wind: number, surge: number): string {
    if (cyclone > 7.0) return "⛔ EVACUATE coastal areas immediately. Seek shelter inland.";
    if (cyclone > 5.0) return "🚨 Avoid coastal areas. Secure vessels and prepare for evacuation.";
    if (cyclone > 3.0) return "⚠ Exercise caution near coastlines. Monitor updates closely.";
    if (wind > 10 || surge > 0.5) return "ℹ Stay alert. Conditions may change rapidly.";
    return "✅ Conditions are safe for normal coastal activity.";
}

function getDirectionArrow(deg?: number): string {
    if (deg === undefined) return "";
    const arrows = ["↑", "↗", "→", "↘", "↓", "↙", "←", "↖"];
    return arrows[Math.round(deg / 45) % 8];
}

function getThreatColor(cycloneRating: number) {
    if (cycloneRating > 5.0) return "#dc2626";
    if (cycloneRating > 3.0) return "#eab308";
    return "#10b981";
}

function getRiskRadius(cycloneRating: number) {
    if (cycloneRating > 7.0) return 80000;
    if (cycloneRating > 5.0) return 60000;
    if (cycloneRating > 3.0) return 40000;
    return 20000;
}

function MapInner({
    data,
    isPreview = false,
}: {
    data: SensorData[] | undefined;
    isPreview?: boolean;
}) {
    useEffect(() => {
        // @ts-expect-error Known leaflet NextJS hydration issue prototype omission
        delete L.Icon.Default.prototype._getIconUrl;
        L.Icon.Default.mergeOptions({
            iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
            iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
            shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
        });
    }, []);

    const displayData = data ?? (isPreview ? DEMO_DATA : undefined);
    if (!displayData && !isPreview) return null;

    return (
        <MapContainer
            center={[15.5, 78.9]}
            zoom={5}
            className="h-full w-full z-0"
            attributionControl={false}
            zoomControl={!isPreview}
            dragging={!isPreview}
            scrollWheelZoom={!isPreview}
        >
            <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
            {(displayData ?? []).map((sensor) => {
                const risk = getRiskLabel(sensor.cyclone_prediction);
                const color = getThreatColor(sensor.cyclone_prediction);

                return (
                    <span key={sensor._id}>
                        {/* Outer risk pulse for EXTREME threats */}
                        {sensor.cyclone_prediction > 7.0 && (
                            <Circle
                                center={[sensor.lat, sensor.lon]}
                                radius={getRiskRadius(sensor.cyclone_prediction) * 1.2}
                                pathOptions={{
                                    color: "#dc2626",
                                    fillColor: "#dc2626",
                                    fillOpacity: 0.03,
                                    weight: 0.5,
                                    dashArray: "2 6",
                                }}
                            />
                        )}

                        {/* Risk Radius */}
                        <Circle
                            center={[sensor.lat, sensor.lon]}
                            radius={getRiskRadius(sensor.cyclone_prediction)}
                            pathOptions={{
                                color,
                                fillColor: color,
                                fillOpacity: sensor.cyclone_prediction > 5.0 ? 0.12 : 0.06,
                                weight: sensor.cyclone_prediction > 5.0 ? 1.5 : 1,
                                dashArray: sensor.cyclone_prediction > 5.0 ? undefined : "6 4",
                            }}
                        />

                        {/* Core marker */}
                        <CircleMarker
                            center={[sensor.lat, sensor.lon]}
                            radius={sensor.cyclone_prediction > 7.0 ? 12 : sensor.cyclone_prediction > 5.0 ? 10 : 7}
                            pathOptions={{
                                color,
                                fillColor: color,
                                fillOpacity: 0.9,
                                weight: sensor.cyclone_prediction > 7.0 ? 3 : 2,
                            }}
                        >
                            {!isPreview && (
                                <Popup className="threat-popup">
                                    <div className="font-mono text-xs min-w-[220px]" style={{ color: "#e2e8f0" }}>
                                        {/* Header */}
                                        <div className="flex items-center justify-between pb-2 mb-2" style={{ borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
                                            <span className="font-bold text-sm tracking-wider" style={{ color: "#f1f5f9" }}>
                                                {sensor.location}
                                            </span>
                                            <span
                                                className="text-[10px] font-bold tracking-widest px-1.5 py-0.5 rounded-sm"
                                                style={{ background: risk.bg, color: risk.color, border: `1px solid ${risk.color}40` }}
                                            >
                                                {risk.label}
                                            </span>
                                        </div>

                                        {/* Quick summary */}
                                        <div className="mb-2 text-[11px]" style={{ color: "#94a3b8" }}>
                                            <span style={{ color: risk.color }} className="font-bold">
                                                {sensor.cyclone_prediction.toFixed(1)}/10
                                            </span>{" "}
                                            threat index • {getWindDescription(sensor.current_wind_mps)} • {getSurgeDescription(sensor.storm_surge_m)}
                                        </div>

                                        {/* Data grid */}
                                        <div className="space-y-1">
                                            <DataRow label="WIND" value={`${sensor.current_wind_mps.toFixed(1)} m/s ${getDirectionArrow(sensor.wind_direction_deg)}`} />
                                            <DataRow label="SURGE" value={`${sensor.storm_surge_m.toFixed(2)} m`} warn={sensor.storm_surge_m > 1.0} />
                                            {sensor.pressure_hpa !== undefined && (
                                                <DataRow label="PRESSURE" value={`${sensor.pressure_hpa.toFixed(0)} hPa`} warn={sensor.pressure_hpa < 1005} />
                                            )}
                                            {sensor.estimated_wave_height_m !== undefined && (
                                                <DataRow label="WAVES" value={`${sensor.estimated_wave_height_m.toFixed(1)} m`} warn={sensor.estimated_wave_height_m > 1.5} />
                                            )}
                                            {sensor.algal_bloom !== undefined && sensor.algal_bloom > 0 && (
                                                <DataRow label="BLOOM" value="⚠ DETECTED" warn />
                                            )}
                                        </div>

                                        {/* Safety advice */}
                                        <div
                                            className="mt-2 pt-2 text-[10px] leading-relaxed"
                                            style={{ borderTop: "1px solid rgba(255,255,255,0.1)", color: risk.color }}
                                        >
                                            {getSafetyAdvice(sensor.cyclone_prediction, sensor.current_wind_mps, sensor.storm_surge_m)}
                                        </div>
                                    </div>
                                </Popup>
                            )}
                        </CircleMarker>
                    </span>
                );
            })}
        </MapContainer>
    );
}

function DataRow({ label, value, warn }: { label: string; value: string; warn?: boolean }) {
    return (
        <div className="flex justify-between items-center">
            <span style={{ color: "#64748b", fontSize: "10px", letterSpacing: "0.05em" }}>{label}</span>
            <span className="font-bold" style={{ color: warn ? "#ef4444" : "#e2e8f0", fontSize: "11px" }}>{value}</span>
        </div>
    );
}

export default memo(MapInner);
