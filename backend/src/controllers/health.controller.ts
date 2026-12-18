import type {
  Request,
  Response,
} from "express";

import {
  getDatabaseStatus,
} from "../config/database.js";

import {
  getStellarHealth,
} from "../services/blockchain/stellar.service.js";

export async function getHealth(
  _req: Request,
  res: Response,
): Promise<void> {
  const stellar = await getStellarHealth();

  const database = getDatabaseStatus();

  const healthy =
    database === "online" &&
    stellar.status === "online";

  res.status(200).json({
    success: healthy,

    application: "XERXES",

    version: "1.0.0",

    status: healthy ? "healthy" : "degraded",

    services: {
      api: "online",
      database,
      stellar: stellar.status,
    },

    blockchain: {
      network: stellar.network,
      networkVerified: stellar.networkVerified,
      latestLedger: stellar.latestLedger,
      protocolVersion: stellar.protocolVersion,
    },

    uptime: Math.floor(process.uptime()),

    timestamp: new Date().toISOString(),
  });
}