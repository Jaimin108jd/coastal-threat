import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
    args: {},
    handler: async (ctx) => {
        return await ctx.db
            .query("threats")
            .order("desc")
            .take(50);
    },
});

export const sendBroadcast = mutation({
    args: {
        location: v.string(),
        severity: v.string(),
        message: v.string(),
    },
    handler: async (ctx, args) => {
        return await ctx.db.insert("threats", {
            location: args.location,
            severity: args.severity,
            message: `[BROADCAST] ${args.message}`,
            source: "BROADCAST",
            active: true,
            createdAt: Date.now(),
        });
    },
});
