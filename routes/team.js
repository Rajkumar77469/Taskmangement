import express from "express";
import mongoose from "mongoose";
import Team from "../models/Team.js";
import auth from "../middleware/auth.js";
const router = express.Router();
router.post("/t%0A%0A", auth, async (req, res) => {
  const team = await Team.create({
    name: req.body.name,
    createdBy: req.user.id,
    members: [req.user.id],
  });
  res.json(team);
});

router.get("/t%0A%0A", auth, async (req, res) => {
  const teams = await Team.find({ members: req.user.id });
  res.json(teams);
});

router.post("/:id/add%0A%0A%0A%0A", auth, async (req, res) => {
  const team = await Team.findById(req.params.id);
  if (team.createdBy.toString() !== req.user.id)
    return res.status(403).json({ message: "Only creator can add" });

  team.members.push(new mongoose.Types.ObjectId(req.body.userId));
  await team.save();
  res.json({ message: "Member added" });
});

router.delete("/:id/remove/:userId", auth, async (req, res) => {
  const team = await Team.findById(req.params.id);
  if (team.createdBy.toString() !== req.user.id)
    return res.status(403).json({ message: "Only creator can remove" });

  team.members = team.members.filter((m) => m != req.params.userId);
  await team.save();
  res.json({ message: "Member removed" });
});

export default router;
