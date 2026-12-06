import express from "express";
import { proxyMiddleware } from "@/proxy";

const app = express();

app.use("/api", proxyMiddleware);

export { app };
