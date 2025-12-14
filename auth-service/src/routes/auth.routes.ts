import { Router } from "express";
import { AuthController } from "../controllers/auth.controller";
import { requireAuth } from "../middlewares/auth.middleware";

const router = Router();
const ctrl = new AuthController();

router.post("/register", ctrl.register.bind(ctrl));
router.post("/login", ctrl.login.bind(ctrl));
router.post("/refresh", ctrl.refresh.bind(ctrl));
router.post("/logout", ctrl.logout.bind(ctrl));
router.get("/me", requireAuth, ctrl.me.bind(ctrl));

export default router;
