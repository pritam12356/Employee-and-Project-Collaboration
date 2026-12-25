const bcrypt = require("bcrypt");

const {
  generateAccessToken,
  generateRefreshToken,
} = require("../../../utils/generateToken");

const {
  findUserByEmail,
  saveRefreshToken,
} = require("../repository/auth.repository");

const loginService = async (loginData) => {
  try {
    const { email, password } = loginData;

    // Find User
    const user = await findUserByEmail(email);

    if (!user) {
      return {
        success: false,
        message: "User not found",
      };
    }

    // Check Active Status
    if (!user.isActive) {
      return {
        success: false,
        message: "User account is inactive",
      };
    }

    // Compare Password
    const isPasswordMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordMatch) {
      return {
        success: false,
        message: "Invalid Password",
      };
    }

    // Generate Tokens
    const accessToken = generateAccessToken(user);

    const refreshToken = generateRefreshToken(user);

    // Save Refresh Token in Database
    await saveRefreshToken(user._id, refreshToken);

    return {
      success: true,
      message: "Login Successful",

      accessToken,
      refreshToken,

      data: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        profileImage: user.profileImage,
      },
    };
  } catch (error) {
    return {
      success: false,
      message: error.message,
    };
  }
};

module.exports = {
  loginService,
};