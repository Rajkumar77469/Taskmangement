import mongoose from "mongoose";
import Team from "../models/Team.js";

const teamMember = async (req, res, next) => {
  const rawTeamId = req.params.teamId || req.body.teamId || "";

  const teamId = rawTeamId.trim(); 

  
  if (!mongoose.Types.ObjectId.isValid(teamId)) {
    return res.status(400).json({ message: "Invalid teamId" });
  }

  const team = await Team.findById(teamId);
  if (!team) {
    return res.status(404).json({ message: "Team not found" });
  }

  if (!team.members.map((id) => id.toString()).includes(req.user.id)) {
    return res.status(403).json({ message: "Not team member" });
  }

  next();
};

export default teamMember;
