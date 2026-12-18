import {
  stellarRpc,
  stellarConfig,
} from "../../config/stellar.js";

export async function getStellarHealth() {
  try {
    const [health, ledger, network] = await Promise.all([
      stellarRpc.getHealth(),
      stellarRpc.getLatestLedger(),
      stellarRpc.getNetwork(),
    ]);

    const correctNetwork =
      network.passphrase === stellarConfig.networkPassphrase;

    return {
      status:
        health.status === "healthy" && correctNetwork
          ? "online"
          : "offline",

      network: stellarConfig.network,

      networkVerified: correctNetwork,

      latestLedger: ledger.sequence,

      protocolVersion: ledger.protocolVersion,
    };
  } catch {
    return {
      status: "offline",

      network: stellarConfig.network,

      networkVerified: false,

      latestLedger: null,

      protocolVersion: null,
    };
  }
}