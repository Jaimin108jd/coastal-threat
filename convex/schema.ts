import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/better-auth/server";

export default defineSchema({
    ...authTables({
        user: {
            role: v.optional(v.string()),
            followedRegions: v.optional(v.array(v.string())),
        }
    }),
    sensors: defineTable({
        location: v.string(),
        lat: v.number(),
        lon: v.number(),
        current_wind_mps: v.number(),
        pressure_hpa: v.number(),
        wind_direction_deg: v.number(),
        cyclone_prediction: v.number(),
        estimated_wave_height_m: v.number(),
        storm_surge_m: v.number(),
        chlorophyll_proxy: v.number(),
        algal_bloom: v.number(),
        timestamp: v.number(),
    }).index("by_timestamp", ["timestamp"]),

    threats: defineTable({
        sensorId: v.id("sensors"),
        severity: v.string(), // "GREEN", "YELLOW", "RED"
        message: v.string(),
        createdAt: v.number(),
    }).index("by_severity", ["severity"]),
});
