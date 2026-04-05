import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const getPreferences = query({
    args: { userId: v.string() },
    handler: async (ctx, args) => {
        return await ctx.db
            .query("userPreferences")
            .withIndex("by_userId", (q) => q.eq("userId", args.userId))
            .first();
    },
});

export const updatePreferences = mutation({
    args: {
        userId: v.string(),
        role: v.string(),
        savedLocations: v.array(v.string()),
        alertThreshold: v.number(),
        smsEnabled: v.boolean(),
        emailEnabled: v.boolean(),
        webNotificationEnabled: v.boolean(),
        phone: v.optional(v.string()),
        notifyEmail: v.optional(v.string()),
    },
    handler: async (ctx, args) => {
        const existing = await ctx.db
            .query("userPreferences")
            .withIndex("by_userId", (q) => q.eq("userId", args.userId))
            .first();

        if (existing) {
            await ctx.db.patch(existing._id, {
                role: args.role,
                savedLocations: args.savedLocations,
                alertThreshold: args.alertThreshold,
                smsEnabled: args.smsEnabled,
                emailEnabled: args.emailEnabled,
                webNotificationEnabled: args.webNotificationEnabled,
                phone: args.phone,
                notifyEmail: args.notifyEmail,
            });
            return existing._id;
        }

        return await ctx.db.insert("userPreferences", {
            userId: args.userId,
            role: args.role,
            savedLocations: args.savedLocations,
            alertThreshold: args.alertThreshold,
            smsEnabled: args.smsEnabled,
            emailEnabled: args.emailEnabled,
            webNotificationEnabled: args.webNotificationEnabled,
            phone: args.phone,
            notifyEmail: args.notifyEmail,
        });
    },
});
