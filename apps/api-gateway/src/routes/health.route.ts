import { IRouter, Router } from "express";

const router: IRouter
 = Router();

router.get("/health", (_, res) => {
  res.status(200).json({
    success: true,
    service: "api-gateway",
    status: "healthy",
    timestamp: new Date().toISOString(),
  });
});

export default router;