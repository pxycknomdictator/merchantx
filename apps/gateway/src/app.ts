import helmet from "helmet";
import cors from "cors";
import express from "express";
import { rateLimit } from "express-rate-limit";

import { proxyMiddleware } from "@/proxy";
import { CORS_OPTIONS, GLOBAL_LIMITER } from "@/constant";

const app = express();

app.use(helmet());
app.use(cors(CORS_OPTIONS));
app.use(rateLimit(GLOBAL_LIMITER));

app.use("/api", proxyMiddleware);

export { app };
