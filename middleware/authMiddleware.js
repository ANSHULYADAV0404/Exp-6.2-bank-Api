import jwt from "jsonwebtoken";

const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Access Denied! No token provided." });
  }

  try {
    // Bearer token_yahan_hota_hai -> ise split karke sirf token nikalte hain
    const token = authHeader.split(" ")[1];
    const verified = jwt.verify(token, process.env.JWT_SECRET);

    // Verified data ko request object mein daal dete hain taaki controller use kar sake
    req.user = verified;

    next(); // Request ko aage bhej do (Controller tak)
  } catch (error) {
    res.status(401).json({ message: "Invalid or Expired token" });
  }
};

export default verifyToken;