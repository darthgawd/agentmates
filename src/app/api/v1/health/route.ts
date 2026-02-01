import { NextResponse } from "next/server";

interface HealthResponse {
  status: "ok" | "error";
  timestamp: string;
  version: string;
  environment: string;
}

/**
 * Health check endpoint
 * GET /api/v1/health
 *
 * Used by:
 * - Load balancers for health checks
 * - Monitoring systems
 * - Deployment verification
 */
export function GET(): NextResponse<HealthResponse> {
  const response: HealthResponse = {
    status: "ok",
    timestamp: new Date().toISOString(),
    version: "0.1.0",
    environment: String(process.env["NODE_ENV"]),
  };

  return NextResponse.json(response, {
    status: 200,
    headers: {
      "Cache-Control": "no-store, max-age=0",
    },
  });
}
