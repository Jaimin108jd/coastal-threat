import { internalMutation } from "./_generated/server";

export const rollupOldData = internalMutation({
    args: {},
    handler: async (ctx) => {
        // 24 Hour Retention for raw sensor data (because it ingests every 10s)
        const twentyFourHoursAgo = Date.now() - 24 * 60 * 60 * 1000;

        // Batch process to avoid hitting transaction limits
        const oldSensors = await ctx.db
            .query("sensors")
            .withIndex("by_timestamp", q => q.lt("timestamp", twentyFourHoursAgo))
            .take(100); // Take 100 at a time

        if (oldSensors.length === 0) return;

        // TODO: In a production scenario, you would aggregate these into the 'rollups' table
        // For now, we simply act as a garbage collector for raw data > 24H
        for (const sensor of oldSensors) {
            // 1. Calculate and insert into Rollup table if needed...

            // 2. Delete the raw data 
            await ctx.db.delete(sensor._id);
        }
    }
});
