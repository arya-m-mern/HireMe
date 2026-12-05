const express = require('express');

const Application = require('../models/Application');
const Job = require('../models/Job');

const protect = require('../middleware/authMiddleware');
const { allowRoles } = require('../middleware/authMiddleware');

const router = express.Router();

// STUDENT APPLIES FOR JOB
router.post(
  '/apply/:jobId',
  protect,
  allowRoles('student'),
  async (req, res) => {
    try {
      const job = await Job.findById(req.params.jobId);

      if (!job) {
        return res.status(404).json({
          message: 'Job not found',
        });
      }

      const existing = await Application.findOne({
        applicant: req.user._id,
        job: job._id,
      });

      if (existing) {
        return res.status(400).json({
          message: 'You already applied for this job',
        });
      }

      const application = await Application.create({
        applicant: req.user._id,
        job: job._id,
        coverNote: req.body.coverNote || '',
      });

      res.status(201).json({
        message: 'Application submitted',
        application,
      });
    } catch (error) {
      res.status(400).json({
        message: 'Could not submit application',
      });
    }
  }
);

// STUDENT'S APPLICATIONS
router.get('/my', protect, allowRoles('student'), async (req, res) => {
  const applications = await Application.find({
    applicant: req.user._id,
  })
    .populate('job')
    .sort({ createdAt: -1 });

  res.json(applications);
});

// RECRUITER VIEWS APPLICANTS
router.get(
  '/job/:jobId',
  protect,
  allowRoles('recruiter'),
  async (req, res) => {
    try {
      const job = await Job.findById(req.params.jobId);

      if (!job) {
        return res.status(404).json({
          message: 'Job not found',
        });
      }

      if (job.postedBy.toString() !== req.user._id.toString()) {
        return res.status(403).json({
          message: 'Access denied',
        });
      }

      const applications = await Application.find({
        job: job._id,
      }).populate('applicant', 'name email skills education resumeUrl');

      res.json(applications);
    } catch (error) {
      res.status(400).json({
        message: 'Could not load applicants',
      });
    }
  }
);

// RECRUITER UPDATES STATUS
router.put(
  '/:id/status',
  protect,
  allowRoles('recruiter'),
  async (req, res) => {
    try {
      const allowedStatuses = [
        'Applied',
        'Reviewed',
        'Shortlisted',
        'Rejected',
      ];

      if (!allowedStatuses.includes(req.body.status)) {
        return res.status(400).json({
          message: 'Invalid application status',
        });
      }

      const application = await Application.findById(req.params.id).populate(
        'job'
      );

      if (!application) {
        return res.status(404).json({
          message: 'Application not found',
        });
      }

      if (
        !application.job ||
        application.job.postedBy.toString() !== req.user._id.toString()
      ) {
        return res.status(403).json({
          message: 'Access denied',
        });
      }

      application.status = req.body.status;
      await application.save();

      res.json({
        message: 'Status updated',
        application,
      });
    } catch (error) {
      res.status(400).json({
        message: 'Could not update status',
      });
    }
  }
);

module.exports = router;



