const express = require("express");
const controller = require("../controllers/task.controller");
const { asyncHandler } = require("../utils/asyncHandler");

const router = express.Router();

router.get("/", asyncHandler(controller.getTasks));
router.post("/", asyncHandler(controller.createTask));
router.delete("/", asyncHandler(controller.deleteTasks));

router.get("/:id", asyncHandler(controller.getTask));
router.patch("/:id", asyncHandler(controller.updateTask));
router.patch("/:id/toggle", asyncHandler(controller.toggleTask));
router.delete("/:id", asyncHandler(controller.deleteTask));

module.exports = router;
