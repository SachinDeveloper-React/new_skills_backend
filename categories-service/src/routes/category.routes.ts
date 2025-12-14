// src/routes/category.routes.ts
import { Router } from "express";
import { CategoryController } from "../controllers/category.controller";
import { validate } from "../middlewares/validate.middleware";
import {
  createCategorySchema,
  updateCategorySchema,
} from "../validators/category.validator";
import { jwtAuthMiddleware } from "../middlewares/auth.middleware";

const router = Router();
const controller = new CategoryController();

router.post("/", validate(createCategorySchema), jwtAuthMiddleware, controller.create);
router.get("/", controller.getAll);
router.get("/:id", controller.getById);
router.put("/:id", validate(updateCategorySchema), jwtAuthMiddleware, controller.update);
router.delete("/:id", jwtAuthMiddleware, controller.delete);

export default router;
