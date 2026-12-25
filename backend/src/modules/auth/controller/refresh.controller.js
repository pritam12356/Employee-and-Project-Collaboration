const {
  refreshAccessTokenService,
} = require("../service/token.service");

const refreshToken = async (req, res) => {
  try {
    const refreshToken = req.cookies.refreshToken;

    const result = await refreshAccessTokenService(refreshToken);

    if (!result.success) {
      return res.status(result.statusCode).json({
        success: false,
        message: result.message,
      });
    }

    const isProd = process.env.NODE_ENV === "production";

    // Set New Access Token Cookie
    res.cookie("accessToken", result.accessToken, {
      httpOnly: true,
      secure: isProd,
      sameSite: isProd ? "none" : "lax",
      maxAge: 15 * 60 * 1000, // 15 Minutes
    });

    return res.status(200).json({
      success: true,
      message: "Access Token Refreshed Successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  refreshToken,
};