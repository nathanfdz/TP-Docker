import jwt from "jsonwebtoken";
const JWT_SECRET = process.env.JWT_SECRET || "change_me";

export function isAuthenticated(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith("Bearer ")) return res.status(401).json({ error: "Missing token" });
  const token = auth.split(" ")[1];
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = payload; // { id, email, role }
    return next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid token" });
  }
}

// export function isAdmin(req, res, next) {
//   if (!req.user) return res.status(401).json({ error: "not authenticated" });
//   if (req.user.role !== "admin") return res.status(403).json({ error: "admin required" });
//   next();
// }