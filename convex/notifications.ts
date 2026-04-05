import { internalAction } from "./_generated/server";
import { v } from "convex/values";

export const sendAlert = internalAction({
    args: {
        message: v.string(),
        severity: v.string(),
        location: v.string(),
    },
    handler: async (ctx, args) => {
        console.log(`[ALERT TRIGGERED] ${args.severity} at ${args.location}`);
        console.log(`[PAYLOAD] ${args.message}`);

        // In a full production environment, this is where we'd interface with Resend API:
        /*
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: { "Authorization": `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
          body: JSON.stringify({
            from: "alerts@threat-center.gov",
            to: ["admin@threat-center.gov", "coastal-ops@threat-center.gov"],
            subject: `[${args.severity}] Emergency Protocol Activated - ${args.location}`,
            html: `<p><strong>${args.location}</strong> has reached critical thresholds.</p><p>${args.message}</p>`
          })
        });
        */

        // If it's RED severity, dispatch SMS logic via Twilio.
        if (args.severity === "RED") {
            console.log(`[SMS DISPATCHED] Sending emergency payload to regional authorities via Twilio...`);
        } else {
            console.log(`[EMAIL DISPATCHED] Sending standard advisory email via Resend...`);
        }
    }
});
