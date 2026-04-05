import { internalAction } from "./_generated/server";
import { api } from "./_generated/api";

// Coastal India test sensor locations with realistic baselines
const TEST_LOCATIONS = [
    { location: "Kandla", lat: 23.03, lon: 70.22, baseWind: 5.5, basePressure: 1009, baseDir: 260, baseCyclone: 2.0, baseWave: 0.5, baseSurge: 0.2, baseChlorophyll: 1.08, baseBloom: 0 },
    { location: "Mumbai", lat: 19.076, lon: 72.877, baseWind: 8.0, basePressure: 1012, baseDir: 240, baseCyclone: 1.5, baseWave: 0.8, baseSurge: 0.3, baseChlorophyll: 0.95, baseBloom: 0 },
    { location: "Chennai", lat: 13.082, lon: 80.270, baseWind: 12.0, basePressure: 1005, baseDir: 180, baseCyclone: 4.5, baseWave: 1.5, baseSurge: 0.8, baseChlorophyll: 1.20, baseBloom: 0 },
    { location: "Kolkata", lat: 22.572, lon: 88.363, baseWind: 6.0, basePressure: 1010, baseDir: 200, baseCyclone: 1.8, baseWave: 0.6, baseSurge: 0.2, baseChlorophyll: 0.80, baseBloom: 0 },
    { location: "Visakhapatnam", lat: 17.686, lon: 83.218, baseWind: 10.0, basePressure: 1007, baseDir: 210, baseCyclone: 3.5, baseWave: 1.2, baseSurge: 0.6, baseChlorophyll: 1.10, baseBloom: 0 },
    { location: "Kochi", lat: 9.931, lon: 76.267, baseWind: 4.0, basePressure: 1013, baseDir: 280, baseCyclone: 1.0, baseWave: 0.3, baseSurge: 0.1, baseChlorophyll: 0.70, baseBloom: 0 },
    { location: "Goa", lat: 15.299, lon: 74.124, baseWind: 7.0, basePressure: 1011, baseDir: 250, baseCyclone: 1.2, baseWave: 0.7, baseSurge: 0.3, baseChlorophyll: 0.85, baseBloom: 0 },
    { location: "Digha", lat: 21.628, lon: 87.510, baseWind: 14.0, basePressure: 998, baseDir: 190, baseCyclone: 6.5, baseWave: 2.5, baseSurge: 1.5, baseChlorophyll: 1.50, baseBloom: 1 },
    { location: "Paradip", lat: 20.316, lon: 86.611, baseWind: 13.0, basePressure: 1000, baseDir: 195, baseCyclone: 5.8, baseWave: 2.0, baseSurge: 1.2, baseChlorophyll: 1.40, baseBloom: 0 },
    { location: "Tuticorin", lat: 8.764, lon: 78.134, baseWind: 5.0, basePressure: 1012, baseDir: 270, baseCyclone: 1.3, baseWave: 0.4, baseSurge: 0.1, baseChlorophyll: 0.75, baseBloom: 0 },
];

function jitter(base: number, variance: number): number {
    return +(base + (Math.random() - 0.5) * 2 * variance).toFixed(2);
}

export const injectTestData = internalAction({
    args: {},
    handler: async (ctx) => {
        // Pick 3-5 random locations per cycle to simulate patchy sensor reports
        const count = 3 + Math.floor(Math.random() * 3);
        const shuffled = [...TEST_LOCATIONS].sort(() => Math.random() - 0.5);
        const selected = shuffled.slice(0, count);

        for (const loc of selected) {
            await ctx.runMutation(api.sensors.insert, {
                location: loc.location,
                lat: loc.lat,
                lon: loc.lon,
                current_wind_mps: jitter(loc.baseWind, 3),
                pressure_hpa: jitter(loc.basePressure, 5),
                wind_direction_deg: jitter(loc.baseDir, 20),
                cyclone_prediction: Math.max(0, Math.min(10, jitter(loc.baseCyclone, 1.5))),
                estimated_wave_height_m: Math.max(0, jitter(loc.baseWave, 0.5)),
                storm_surge_m: Math.max(0, jitter(loc.baseSurge, 0.3)),
                chlorophyll_proxy: Math.max(0, jitter(loc.baseChlorophyll, 0.3)),
                algal_bloom: Math.random() > 0.9 ? 1 : 0,
            });
        }
    },
});
