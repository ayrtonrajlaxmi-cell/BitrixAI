const prisma = require("../config/db");

const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");

async function loginUser(email, password) {

  // FIND USER

  const user = await prisma.users.findUnique({
    where: {
      email: email
    },
    include: {
      roles: true
    }
  });

  if (!user) {

    throw new Error("User not found");

  }

  // VERIFY PASSWORD

  const isValid = await bcrypt.compare(
    password,
    user.password_hash
  );

  if (!isValid) {

    throw new Error("Invalid password");

  }

  // GENERATE JWT

  const token = jwt.sign(
    {
      id: user.id,
      email: user.email,
      role: user.roles?.role_name || "EMPLOYEE"
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d"
    }
  );

  return {
    token,
    user
  };
}

module.exports = {
  loginUser
};