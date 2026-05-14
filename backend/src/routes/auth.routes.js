const express = require("express");

const router = express.Router();

const authMiddleware =
require("../auth/auth.middleware");

const rbacMiddleware =
require("../auth/rbac.middleware");

const {
  loginUser
} = require("../auth/auth.service");



router.post("/login", async (req, res) => {

  try {

    const {
      email,
      password
    } = req.body;

    const result = await loginUser(
      email,
      password
    );

   res.json({
  success: true,
  token: result.token,
  user: JSON.parse(
    JSON.stringify(
      result.user,
      (_, value) =>
        typeof value === "bigint"
          ? value.toString()
          : value
    )
  )
});

  } catch (error) {

    res.status(401).json({
      success: false,
      message: error.message
    });

  }

});


router.get("/me",
  authMiddleware,
  async (req, res) => {

    res.json({
      success: true,
      user: req.user
    });

  }
);


router.get("/admin-only",
  authMiddleware,
  rbacMiddleware("ADMIN"),
  async (req, res) => {

    res.json({
      success: true,
      message: "Welcome Admin"
    });

  }
);

module.exports = router;