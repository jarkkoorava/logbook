import { Router } from "express";
import * as locationController from "@controllers/locationController";

const router = Router();

router.get("/", locationController.getAll);
router.get("/:id", locationController.getOne);
router.post("/", locationController.create);
router.put("/:id", locationController.update);
router.delete("/:id", locationController.remove);

export default router;
