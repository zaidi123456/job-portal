const express = require("express");
const prisma = require("../lib/prisma");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();


// Create Job (Employer only)
router.post(
  "/",
  authMiddleware,
  roleMiddleware(["employer"]),
  async (req, res) => {
    try {
      const {
        title,
        description,
        company,
        location,
        salary
      } = req.body;


      const job = await prisma.job.create({
        data: {
          title,
          description,
          company,
          location,
          salary,
          employerId: req.user.id,
        },
      });


      res.json({
        message: "Job created successfully",
        job,
      });


    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  }
);


// Get All Jobs
router.get("/", async (req, res) => {
  try {

    const jobs = await prisma.job.findMany({
      include: {
        employer: {
          select: {
            name: true,
            email: true,
          },
        },
      },
    });


    res.json(jobs);


  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


module.exports = router;