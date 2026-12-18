import app from "./app.js";

import { env } from "./config/env.js";

import {
  connectDatabase,
  disconnectDatabase,
} from "./config/database.js";

import {
  getStellarHealth,
} from "./services/blockchain/stellar.service.js";

async function startServer() {
  try {
    await connectDatabase();

    const stellar = await getStellarHealth();

    console.log("Stellar RPC status:", stellar.status);

    const server = app.listen(env.PORT, () => {
      console.log("====================================");
      console.log("XERXES BACKEND");
      console.log("Trust Without Boundaries");
      console.log("====================================");
      console.log(`Port: ${env.PORT}`);
      console.log(`Environment: ${env.NODE_ENV}`);
      console.log(`Network: ${env.STELLAR_NETWORK}`);
      console.log(`API: http://localhost:${env.PORT}`);
      console.log("====================================");
    });

    let shuttingDown = false;

    const shutdown = () => {
      if (shuttingDown) return;

      shuttingDown = true;

      console.log("Shutting down XERXES backend...");

      const timeout = setTimeout(() => {
        process.exit(1);
      }, 10000);

      timeout.unref();

      server.close(async (error) => {
        try {
          await disconnectDatabase();
          clearTimeout(timeout);
          process.exit(error ? 1 : 0);
        } catch {
          process.exit(1);
        }
      });
    };

    process.on("SIGINT", shutdown);
    process.on("SIGTERM", shutdown);

  } catch (error) {
    console.error(
      "Backend startup failed:",
      error instanceof Error ? error.name : "UnknownError",
    );

    process.exit(1);
  }
}

void startServer();