import { httpRouter } from "convex/server";
import { auth } from "@convex-dev/better-auth/server";
import { ingestThreatData } from "./ingestion";

const http = httpRouter();

auth.addHttpRoutes(http);

http.route({
    path: "/ingest",
    method: "POST",
    handler: ingestThreatData,
});

export default http;
