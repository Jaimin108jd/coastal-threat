import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const insert = mutation({
    args: {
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
    },
    handler: async (ctx, args) => {
        const sensorId = await ctx.db.insert("sensors", {
            ...args,
            timestamp: Date.now(),
        });

        // Simple Threat Threshold Evaluation
        if (args.cyclone_prediction > 5.0 || args.storm_surge_m > 1.0) {
            await ctx.db.insert("threats", {
                sensorId,
                severity: "RED",
                message: `High cyclone/surge risk at ${args.location}`,
                createdAt: Date.now(),
            });
        } else if (args.cyclone_prediction > 3.0) {
            await ctx.db.insert("threats", {
                sensorId,
                severity: "YELLOW",
                message: `Elevated risk at ${args.location}`,
                createdAt: Date.now(),
            });
        }

        return sensorId;
    },
});

export const getLatest = query({
    args: {},
    handler: async (ctx) => {
        return await ctx.db.query("sensors").withIndex("by_timestamp").order("desc").take(500);
    },
});

export const getThreats = query({
    args: {},
    handler: async (ctx) => {
        return await ctx.db.query("threats").order("desc").take(50);
    }
});
