import { Injectable } from "@nestjs/common";

@Injectable()
export class HealthService {
  check() {
    return {
      status: "ok",
      timestamp: new Date().toISOString(),
      service: "luminaoj-api",
      version: "0.0.1",
    };
  }

  ready() {
    // TODO: Check database connection, redis, etc.
    return {
      status: "ready",
      timestamp: new Date().toISOString(),
    };
  }

  live() {
    return {
      status: "alive",
      timestamp: new Date().toISOString(),
    };
  }
}
