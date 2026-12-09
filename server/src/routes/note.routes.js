const express = require("express");
const controller = require("../controllers/note.controller");
const { asyncHandler } = require("../utils/asyncHandler");

const router = express.Router();

router.get("/", asyncHandler(controller.getNotes));
router.post("/", asyncHandler(controller.createNote));
router.delete("/", asyncHandler(controller.deleteNotes));

router.get("/:id", asyncHandler(controller.getNote));
router.patch("/:id", asyncHandler(controller.updateNote));
router.delete("/:id", asyncHandler(controller.deleteNote));

module.exports = router;
