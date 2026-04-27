export const requireAuth = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res
        .status(401)
        .json({ message: "Unauthorized - no token provided" });
    }

    // decode the JWT to get the user ID
    const decoded = JSON.parse(
      Buffer.from(token.split(".")[1], "base64").toString(),
    );

    if (!decoded?.sub) {
      return res.status(401).json({ message: "Unauthorized - invalid token" });
    }

    // attach user ID to request object so any route can use it
    req.userId = decoded.sub;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Unauthorized - token error" });
  }
};
