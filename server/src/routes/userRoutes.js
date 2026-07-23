const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const prisma = require("../lib/prisma");

const router = express.Router();


// Get logged-in user profile
router.get("/profile", authMiddleware, async (req, res) => {
  try {

    const user = await prisma.user.findUnique({
      where: {
        id: req.user.id,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.json(user);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});
const roleMiddleware = require("../middleware/roleMiddleware");

router.get(
  "/employer-area",
  authMiddleware,
  roleMiddleware(["employer"]),
  (req, res) => {
    res.json({
      message: "Welcome Employer",
      user: req.user,
    });
  }
);
module.exports = router;