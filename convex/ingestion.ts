import { httpAction } from "./_generated/server";
import { api } from "./_generated/api";

export const ingestThreatData = httpAction(async (ctx, request) => {
    if (request.method !== "POST") {
        return new Response("Method not allowed", { status: 405 });
    }

    try {
        const data = await request.json();

        // Validate required fields crudely
        if (!data.location || data.lat === undefined || data.lon === undefined) {
            return new Response("Missing required location data", { status: 400 });
        }

        // Insert into sensors
        await ctx.runMutation(api.sensors.insert, data);

        return new Response("OK", { status: 200 });
    } catch (err) {
        return new Response("Invalid request payload", { status: 400 });
    }
});
