import mongoose from "mongoose";
import { env } from "./env.js";

export async function connectDatabase(): Promise<void> {
  await mongoose.connect(env.MONGODB_URI, {
    dbName: "xerxes",
    serverSelectionTimeoutMS: 10000,
  });

  console.log("MongoDB connected successfully");
}

export async function disconnectDatabase(): Promise<void> {
  await mongoose.disconnect();
}

export function getDatabaseStatus(): string {
  return mongoose.connection.readyState === 1
    ? "online"
    : "offline";
}