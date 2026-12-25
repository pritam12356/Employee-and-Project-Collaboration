const bcrypt = require("bcrypt");
const User = require("../modules/auth/model/user.model");

const createDefaultAdmin = async () => {
  try {
    const admin = await User.findOne({
      email: process.env.ADMIN_EMAIL,
    });

    if (admin) {
      console.log("Default Admin Already Present");
      return;
    }

    const hashedPassword = await bcrypt.hash(
      process.env.ADMIN_PASSWORD,
      11
    );

    await User.create({
      fullName: process.env.ADMIN_NAME,
      email: process.env.ADMIN_EMAIL,
      password: hashedPassword,
      role: "admin",
    });
    console.log("Admin Seeding Successfully");
  } catch (error) {
    console.log("Error in Admin Seeding:", error.message);
  }
};
module.exports = createDefaultAdmin;