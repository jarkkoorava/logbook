import { Router } from "express";
import * as skydiveController from "@controllers/skydiveController";

const router = Router();

router.get("/", skydiveController.getAll);
router.get("/:id", skydiveController.getOne);

export default router;
