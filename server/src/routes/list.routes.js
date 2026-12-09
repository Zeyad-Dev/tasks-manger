const express = require("express");
const controller = require("../controllers/list.controller");
const { asyncHandler } = require("../utils/asyncHandler");

const router = express.Router();

router.get("/", asyncHandler(controller.getLists));
router.post("/", asyncHandler(controller.createList));
router.delete("/", asyncHandler(controller.deleteLists));

router.delete("/:id", asyncHandler(controller.deleteList));

module.exports = router;
