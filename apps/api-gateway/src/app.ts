import express, { type Express} from "express";
import helmet from "helmet";
import cors from "cors";
import compression from "compression";

import healthRouter from "./routes/health.route.js";

const app: Express = express();

app.use(helmet());

app.use(cors());

app.use(compression());

app.use(express.json());

app.use("/api", healthRouter);

export default app;