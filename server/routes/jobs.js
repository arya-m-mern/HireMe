const express = require('express');

const Job = require('../models/Job');
const Application = require('../models/Application');
const protect = require('../middleware/authMiddleware');
const { allowRoles } = require('../middleware/authMiddleware');

const router = express.Router();

// VIEW AND SEARCH JOBS
router.get('/', async (req, res) => {
  try {
    const filter = {};

    if (req.query.search) {
      const search = String(req.query.search);

      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } },
      ];
    }

    if (req.query.type) {
      filter.type = req.query.type;
    }

    const jobs = await Job.find(filter)
      .populate('postedBy', 'name email')
      .sort({ createdAt: -1 });

    res.json(jobs);
  } catch (error) {
    res.status(500).json({
      message: 'Could not load jobs',
    });
  }
});

// CREATE JOB
router.post('/', protect, allowRoles('recruiter'), async (req, res) => {
  try {
    const { title, company, location, type, description, skills } = req.body;

    if (!title || !company || !location || !description) {
      return res.status(400).json({
        message: 'Required job fields are missing',
      });
    }

    const job = await Job.create({
      title,
      company,
      location,
      type,
      description,
      skillsRequired: Array.isArray(skills)
        ? skills
        : typeof skills === 'string'
          ? skills.split(',').map(s => s.trim())
          : [],
      postedBy: req.user._id,
    });

    res.status(201).json({
      message: 'Job posted successfully',
      job,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Could not post job',
    });
  }
});

// DELETE OWN JOB
router.delete('/:id', protect, allowRoles('recruiter'), async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        message: 'Job not found',
      });
    }

    if (job.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: 'You can only delete your own jobs',
      });
    }

    await Application.deleteMany({ job: job._id });
    await job.deleteOne();

    res.json({
      message: 'Job deleted successfully',
    });
  } catch (error) {
    res.status(400).json({
      message: 'Could not delete job',
    });
  }
});

module.exports = router;



