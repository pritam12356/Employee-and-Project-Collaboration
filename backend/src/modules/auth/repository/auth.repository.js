const User = require("../model/user.model");


const findUserByEmail = async (email) => {
  return await User.findOne({ email });
};


const findUserById = async (id) => {
  return await User.findById(id);
};


const saveRefreshToken = async (userId, refreshToken) => {
  return await User.findByIdAndUpdate(
    userId,
    {
      refreshToken,
    },
    {
      new: true,
    }
  );
};


const findUserByRefreshToken = async (refreshToken) => {
  return await User.findOne({
    refreshToken,
  });
};


const removeRefreshToken = async (userId) => {
  return await User.findByIdAndUpdate(
    userId,
    {
      refreshToken: null,
    },
    {
      new: true,
    }
  );
};

module.exports = {
  findUserByEmail,
  findUserById,
  saveRefreshToken,
  findUserByRefreshToken,
  removeRefreshToken,
};