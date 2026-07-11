import { Router } from "express";
import { AuthController } from "../controllers/auth.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { Roles } from "../constants/roles.js";
import { authorize } from "../middlewares/authorize.middleware.js";

const router: Router = Router();
const controller = new AuthController();

router.post("/register", controller.register.bind(controller));
router.post(
  "/login",
  controller.login.bind(controller)
);
router.get("/me",authMiddleware, controller.me.bind(controller));
router.get("/admin", authMiddleware, authorize(Roles.ADMIN),(_req, res) => {
  res.json({
    success: true,
    message: "Welcome Admin",
  })
});

export default router;