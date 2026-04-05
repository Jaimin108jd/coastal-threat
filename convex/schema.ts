import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { tables as authTables } from "./betterAuth/schema";

export default defineSchema({
    ...authTables,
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
        sensorId: v.optional(v.id("sensors")),
        location: v.optional(v.string()),
        severity: v.string(), // "GREEN", "YELLOW", "RED"
        message: v.string(),
        source: v.optional(v.string()), // "SENSOR" or "BROADCAST"
        active: v.optional(v.boolean()),
        createdAt: v.number(),
    }).index("by_severity", ["severity"]),

    rollups: defineTable({
        location: v.string(),
        hour: v.string(), // ISO String YYYY-MM-DDTHH:00:00.000Z
        avg_wind_mps: v.number(),
        avg_surge_m: v.number(),
        max_threat: v.number(),
    }).index("by_location_hour", ["location", "hour"]),

    userPreferences: defineTable({
        userId: v.string(),
        role: v.string(), // "fisherfolk", "government", "ngo"
        savedLocations: v.array(v.string()),
        alertThreshold: v.number(), // 0-100 risk percentage
        smsEnabled: v.boolean(),
        emailEnabled: v.boolean(),
        webNotificationEnabled: v.boolean(),
        phone: v.optional(v.string()),
        notifyEmail: v.optional(v.string()),
    }).index("by_userId", ["userId"]),
});
