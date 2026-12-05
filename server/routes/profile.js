const express = require('express');

const User = require('../models/User');
const protect = require('../middleware/authMiddleware');
const { allowRoles } = require('../middleware/authMiddleware');
const upload = require('../middleware/multerConfig');

const router = express.Router();

router.put('/update', protect, allowRoles('student'), async (req, res) => {
  try {
    const allowed = [
      'name',
      'bio',
      'location',
      'skills',
      'education',
      'experience',
      'github',
      'linkedin',
    ];

    const updates = {};

    for (const field of allowed) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    // Convert comma-separated skills into an array
    if (typeof updates.skills === 'string') {
      updates.skills = updates.skills
        .split(',')
        .map(skill => skill.trim())
        .filter(Boolean);
    }

    // Convert education text into the format MongoDB expects
    if (typeof updates.education === 'string') {
      const parts = updates.education
        .split(',')
        .map(item => item.trim());

      updates.education = updates.education.trim()
        ? [{
            degree: parts[0] || '',
            institute: parts[1] || '',
            year: parts.slice(2).join(', ') || '',
          }]
        : [];
    }

    // Convert experience text into the format MongoDB expects
    if (typeof updates.experience === 'string') {
      const description = updates.experience.trim();

      updates.experience = description
        ? [{
            role: 'Academic Project',
            company: 'HireMe',
            duration: description,
          }]
        : [];
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      updates,
      {
        new: true,
        runValidators: true,
      }
    ).select('-password');

    if (!user) {
      return res.status(404).json({
        message: 'Student profile not found',
      });
    }

    res.json({
      message: 'Profile updated successfully!',
      user,
    });

  } catch (error) {
    console.error('PROFILE UPDATE ERROR:', error);

    res.status(400).json({
      message: error.message || 'Profile update failed',
    });
  }
});

router.post(
  '/resume',
  protect,
  allowRoles('student'),
  upload.single('resume'),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          message: 'Select a PDF resume',
        });
      }

      const resumeUrl = `/uploads/${req.file.filename}`;

      await User.findByIdAndUpdate(req.user._id, {
        resume: resumeUrl,
      });

      res.json({
        message: 'Resume uploaded',
        resumeUrl,
      });
    } catch (error) {
      console.error('RESUME UPLOAD ERROR:', error);
      res.status(500).json({
        message: 'Resume upload failed',
      });
    }
  }
);

router.post(
  '/image',
  protect,
  allowRoles('student'),
  upload.single('profileImage'),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          message: 'Select a profile image',
        });
      }

      const profileImageUrl = `/uploads/${req.file.filename}`;

      await User.findByIdAndUpdate(req.user._id, {
        profileImage: profileImageUrl,
      });

      res.json({
        message: 'Profile image uploaded',
        profileImageUrl,
      });
    } catch (error) {
      console.error('PROFILE IMAGE ERROR:', error);
      res.status(500).json({
        message: 'Profile image upload failed',
      });
    }
  }
);

module.exports = router;
