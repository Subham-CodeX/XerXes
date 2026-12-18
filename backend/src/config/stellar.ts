import {
  rpc,
  Networks,
} from "@stellar/stellar-sdk";

import { env } from "./env.js";

export const stellarRpc = new rpc.Server(
  env.STELLAR_RPC_URL,
  {
    allowHttp: false,
    timeout: 10000,
  },
);

export const stellarConfig = {
  network: "testnet",

  networkPassphrase: Networks.TESTNET,

  rpcUrl: env.STELLAR_RPC_URL,

  horizonUrl: env.STELLAR_HORIZON_URL,

  nativeAsset: "XLM",

  decimals: 7,

  stroopsPerXlm: 10000000n,
} as const;