import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
// import rateLimit from "express-rate-limit";
import { rateLimit } from "express-rate-limit";

import { env } from "./config/env.js";

import apiRoutes from "./routes/index.js";

import {
  notFound,
  errorHandler,
} from "./middleware/error.middleware.js";

const app = express();

app.disable("x-powered-by");

app.use(helmet());

app.use(
  cors({
    origin: env.CLIENT_URL,

    credentials: true,

    methods: [
      "GET",
      "POST",
      "PUT",
      "PATCH",
      "DELETE",
      "OPTIONS",
    ],

    allowedHeaders: [
      "Content-Type",
      "Authorization",
    ],
  }),
);

app.use(express.json({ limit: "100kb" }));

app.use(
  express.urlencoded({
    extended: false,
    limit: "100kb",
  }),
);

app.use(cookieParser());

app.use(
  "/api",
  rateLimit({
    windowMs: 15 * 60 * 1000,

    limit: 300,

    standardHeaders: true,

    legacyHeaders: false,

    message: {
      success: false,
      message: "Too many requests. Try again later.",
    },
  }),
);

app.get("/", (_req, res) => {
  res.json({
    success: true,
    application: "XERXES",
    tagline: "Trust Without Boundaries",
    version: "1.0.0",
    network: "Stellar Testnet",
  });
});

app.use("/api/v1", apiRoutes);

app.use(notFound);

app.use(errorHandler);

export default app;