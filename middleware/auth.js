import jwt from "jsonwebtoken";

const auth = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "Unauthorized" });
  }

 
  const token = authHeader.split(" ")[1];

  try {
    req.user = jwt.verify(token, "secret");
    next();
  } catch (err) {
    return res.status(403).json({ message: "Invalid token" });
  }
};

export default auth;
