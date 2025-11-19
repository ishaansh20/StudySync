import express from "express";
import {
  getPlanner,
  createPlanner,
  updatePlanner,
  deletePlanner,
} from "../controllers/plannerController.js";
import { protect } from "../middlewares/auth.js";

const router = express.Router();

// All routes are protected
router.use(protect);

router.route("/").get(getPlanner).post(createPlanner);

router.route("/:id").put(updatePlanner).delete(deletePlanner);

export default router;
