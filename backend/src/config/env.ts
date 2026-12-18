import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),

  PORT: z.coerce.number().int().min(1).max(65535).default(5000),

  CLIENT_URL: z.string().url(),

  MONGODB_URI: z
    .string()
    .min(1)
    .refine(
      (value) =>
        value.startsWith("mongodb://") ||
        value.startsWith("mongodb+srv://"),
      "Invalid MongoDB URI",
    ),

  JWT_ACCESS_SECRET: z.string().min(64),

  JWT_REFRESH_SECRET: z.string().min(64),

  JWT_ACCESS_EXPIRES_IN: z.string().default("15m"),

  JWT_REFRESH_EXPIRES_IN: z.string().default("7d"),

  STELLAR_NETWORK: z.literal("testnet"),

  STELLAR_RPC_URL: z.literal(
    "https://soroban-testnet.stellar.org",
  ),

  STELLAR_HORIZON_URL: z.literal(
    "https://horizon-testnet.stellar.org",
  ),

  STELLAR_NETWORK_PASSPHRASE: z.literal(
    "Test SDF Network ; September 2015",
  ),
}).refine(
  (data) => data.JWT_ACCESS_SECRET !== data.JWT_REFRESH_SECRET,
  {
    message: "Access and refresh secrets must be different",
    path: ["JWT_REFRESH_SECRET"],
  },
);

const result = envSchema.safeParse(process.env);

if (!result.success) {
  console.error(
    "Invalid environment configuration:",
    result.error.issues.map((issue) => ({
      field: issue.path.join("."),
      message: issue.message,
    })),
  );

  process.exit(1);
}

export const env = result.data;