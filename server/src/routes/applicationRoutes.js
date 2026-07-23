const express = require("express");
const prisma = require("../lib/prisma");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();


// Candidate applies for a job
router.post(
  "/:jobId",
  authMiddleware,
  roleMiddleware(["candidate"]),
  async (req, res) => {

    try {

      const application = await prisma.application.create({
        data: {
          jobId: Number(req.params.jobId),
          userId: req.user.id,
        },
      });


      res.json({
        message: "Application submitted",
        application,
      });


    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }

  }
);


// Employer view all applications
router.get(
  "/",
  authMiddleware,
  roleMiddleware(["employer"]),
  async (req, res) => {

    try {

      const applications = await prisma.application.findMany({

        where: {
          job: {
            employerId: req.user.id,
          },
        },

        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },

          job: {
            select: {
              title: true,
              company: true,
            },
          },
        },

      });


      res.json(applications);


    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }

  }
);


// Employer view applicants for one job
router.get(
  "/job/:jobId",
  authMiddleware,
  roleMiddleware(["employer"]),
  async (req, res) => {

    try {

      const applications = await prisma.application.findMany({

        where: {
          jobId: Number(req.params.jobId),
        },

        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },

          job: {
            select: {
              title: true,
              company: true,
            },
          },
        },

      });


      res.json(applications);


    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }

  }
);


// Employer update application status
router.patch(
  "/:id",
  authMiddleware,
  roleMiddleware(["employer"]),
  async (req, res) => {

    try {

      const { status } = req.body;


      const application = await prisma.application.update({

        where: {
          id: Number(req.params.id),
        },

        data: {
          status,
        },

      });


      res.json({
        message: "Application status updated",
        application,
      });


    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }

  }
);


module.exports = router;