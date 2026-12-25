const {
  verifyRefreshToken,
  generateAccessToken,
} = require("../../../utils/generateToken");

const {
  findUserByRefreshToken,
  removeRefreshToken,
  findUserById,
} = require("../repository/auth.repository");

// Refresh Access Token Service

const refreshAccessTokenService = async (refreshToken) => {
  try {
    if (!refreshToken) {
      return {
        success: false,
        statusCode: 401,
        message: "Refresh Token Missing",
      };
    }

    // Verify Refresh Token
    const decoded = verifyRefreshToken(refreshToken);

    // Find User By Refresh Token
    const user = await findUserByRefreshToken(refreshToken);

    if (!user) {
      return {
        success: false,
        statusCode: 401,
        message: "Invalid Refresh Token",
      };
    }

    // Extra Security
    if (decoded.id.toString() !== user._id.toString()) {
      return {
        success: false,
        statusCode: 401,
        message: "Token Mismatch",
      };
    }

    // Generate New Access Token
    const accessToken = generateAccessToken(user);

    return {
      success: true,
      accessToken,
    };
  } catch (error) {
    return {
      success: false,
      statusCode: 401,
      message: "Refresh Token Expired",
    };
  }
};

// Logout Service
const logoutService = async (userId) => {
  try {
    const user = await findUserById(userId);

    if (!user) {
      return {
        success: false,
        statusCode: 404,
        message: "User Not Found",
      };
    }

    // Remove Refresh Token
    await removeRefreshToken(user._id);

    return {
      success: true,
      message: "Logout Successful",
    };
  } catch (error) {
    return {
      success: false,
      statusCode: 500,
      message: error.message,
    };
  }
};

module.exports = {
  refreshAccessTokenService,
  logoutService,
};