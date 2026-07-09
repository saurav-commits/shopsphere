import express, { type Express } from "express";
import helmet from "helmet";
import cors from "cors";
import compression from "compression";
import healthRouter from "./routes/health.route.js";
import authRouter from "./routes/auth.route.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";

const app: Express = express();

app.use(helmet());
app.use(cors());
app.use(compression());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/health", healthRouter);
app.use("/auth", authRouter);
app.use(errorMiddleware);

export default app;