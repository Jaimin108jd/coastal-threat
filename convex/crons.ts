import { cronJobs } from "convex/server";
import { internal } from "./_generated/api";

const crons = cronJobs();

// Runs every hour to clean up raw high-frequency data (24h retention)
// and generate aggregated hourly rollups (7d retention)
crons.hourly(
    "rollup-old-sensor-data",
    { minuteUTC: 0 },
    internal.retention.rollupOldData
);

// TEMPORARY: Inject test sensor data every 10 minutes
// Remove this when connecting to real sensor API
crons.interval(
    "inject-test-sensor-data",
    { minutes: 10 },
    internal.testData.injectTestData,
);

export default crons;
