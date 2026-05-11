const express = require("express");

const {
  getTasks,
  addTask,
  changeStatus,
  searchTask,
} = require("../controllers/taskController");

const router = express.Router();

router.get("/", getTasks);

router.post("/", addTask);

router.patch("/:id/status", changeStatus);

router.get("/search", searchTask);

module.exports = router;