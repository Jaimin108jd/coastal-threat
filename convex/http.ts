import { httpRouter } from "convex/server";
import { authComponent, createAuth } from "./auth";
import { ingestThreatData } from "./ingestion";

const http = httpRouter();

authComponent.registerRoutes(http, createAuth);

http.route({
    path: "/ingest",
    method: "POST",
    handler: ingestThreatData,
});

export default http;