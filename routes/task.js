import express from "express";

import Task from "../models/Task.js";
import ActivityLog from "../models/ActivityLog.js";
import auth from "../middleware/auth.js";
import teamMember from "../middleware/teamMember.js";

const router = express.Router();
// CREATE TASK
router.post("/:teamId%0A%0A%0A%0A%0A", auth, teamMember, async (req, res) => {
  const task = await Task.create({
    teamId: req.params.teamId,
    title: req.body.title,
    description: req.body.description,
  });

  await ActivityLog.create({
    action: "TASK_CREATED",
    taskId: task._id,
    userId: req.user.id,
  });

  res.json(task);
});




// GET TASKS
import mongoose from "mongoose";

router.get("/:teamId", auth, teamMember, async (req, res) => {
  const teamId = req.params.teamId.trim(); // 🔥 MOST IMPORTANT

  if (!mongoose.Types.ObjectId.isValid(teamId)) {
    return res.status(400).json({ message: "Invalid teamId" });
  }

  const tasks = await Task.find({ teamId });
  res.json(tasks);
});



router.patch("/:id/move", auth, async (req, res) => {

  const taskId = req.params.id.trim(); 

  if (!mongoose.Types.ObjectId.isValid(taskId)) {
    return res.status(400).json({ message: "Invalid taskId" });
  }

  const task = await Task.findById(taskId);
  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  task.status = req.body.status;
  await task.save();

  await ActivityLog.create({
    action: "TASK_MOVED",
    taskId: task._id,
    userId: req.user.id,
  });

  res.json(task);
});



// ASSIGN TASK
router.patch("/:id/assign", auth, async (req, res) => {
  const task = await Task.findById(req.params.id);
  task.assignedTo = req.body.userId;
  await task.save();

  await ActivityLog.create({
    action: "TASK_ASSIGNED",
    taskId: task._id,
    userId: req.user.id,
  });

  res.json(task);
});



// COMMENT
router.post("/:id/comment", auth, async (req, res) => {
  const task = await Task.findById(req.params.id);
  task.comments.push({
    text: req.body.text,
    createdBy: req.user.id,
  });
  await task.save();

  await ActivityLog.create({
    action: "COMMENT_ADDED",
    taskId: task._id,
    userId: req.user.id,
  });

  res.json(task);
});


// DELETE TASK
router.delete("/:id", auth, async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);

  await ActivityLog.create({
    action: "TASK_DELETED",
    taskId: task._id,
    userId: req.user.id,
  });

  res.json({ message: "Task deleted" });
});

export default router;
