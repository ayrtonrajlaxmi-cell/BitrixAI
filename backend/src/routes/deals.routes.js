const express = require("express");

const router = express.Router();

const prisma = require("../config/db");

const authMiddleware =
require("../auth/auth.middleware");

const rbacMiddleware =
require("../auth/rbac.middleware");

// GET ALL DEALS

router.get(
  "/",
  authMiddleware,
  rbacMiddleware(
    "ADMIN",
    "MANAGER",
    "SALES"
  ),
  async (req, res) => {

    try {

      const deals =
        await prisma.deals.findMany({

          orderBy: {
            created_at: "desc"
          },

          take: 100
        });

      const safeDeals = JSON.parse(
        JSON.stringify(
          deals,
          (_, value) =>
            typeof value === "bigint"
              ? value.toString()
              : value
        )
      );

      res.json({
        success: true,
        count: safeDeals.length,
        data: safeDeals
      });

    } catch (error) {

      res.status(500).json({
        success: false,
        message: error.message
      });

    }

  }
);

module.exports = router;