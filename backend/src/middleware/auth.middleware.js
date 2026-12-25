const {verifyAccessToken,} = require("../utils/generateToken");

const verifyToken = (req, res, next) => {
  try {
    // Read Access Token Cookie
    const accessToken = req.cookies.accessToken;

    if (!accessToken) {
      return res.status(401).json({
        success: false,
        message: "Access Token Missing",
      });
    }
    // Verify Access Token
    const decoded = verifyAccessToken(accessToken);
    // Store User Details
    req.user = decoded;

    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        message: "Access Token Expired",
      });
    }

    return res.status(401).json({
      success: false,
      message: "Invalid Access Token",
    });
  }
};

module.exports = verifyToken;