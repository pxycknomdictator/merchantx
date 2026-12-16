import helmet from "helmet";
import cors from "cors";
import express from "express";

import { CORS_OPTIONS } from "@/constant";

const app = express();

app.use(helmet());
app.use(cors(CORS_OPTIONS));

export { app };
