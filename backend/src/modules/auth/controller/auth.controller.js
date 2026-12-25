const { loginService } = require("../service/auth.service");

const login = async (req, res) => {
  try {
    const result = await loginService(req.body);

    if (!result.success) {
      return res.status(401).json(result);
    }

    const isProd = process.env.NODE_ENV === "production";

    // Access Token Cookie set
    res.cookie("accessToken", result.accessToken, {
      httpOnly: true,
      secure: isProd,
      sameSite: isProd ? "none" : "lax",
      maxAge: 15 * 60 * 1000, 
    });

    // Refresh Token Cookie
    res.cookie("refreshToken", result.refreshToken, {
      httpOnly: true,
      secure: isProd,
      sameSite: isProd ? "none" : "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, 
    });

    return res.status(200).json({
      success: true,
      message: result.message,
      data: result.data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  login,
};