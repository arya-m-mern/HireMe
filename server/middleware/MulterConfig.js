const multer = require('multer');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');

const uploadFolder = path.join(__dirname, '../uploads');

fs.mkdirSync(uploadFolder, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadFolder);
  },
  filename: (req, file, cb) => {
    const extension = path.extname(file.originalname).toLowerCase();

    cb(null, crypto.randomUUID() + extension);
  },
});

const fileFilter = (req, file, cb) => {
  const isResume = file.fieldname === 'resume';
  const isImage = file.fieldname === 'profileImage';

  const validResume =
    isResume &&
    file.mimetype === 'application/pdf' &&
    path.extname(file.originalname).toLowerCase() === '.pdf';

  const validImage =
    isImage &&
    ['image/jpeg', 'image/png'].includes(file.mimetype) &&
    ['.jpg', '.jpeg', '.png'].includes(
      path.extname(file.originalname).toLowerCase()
    );

  if (validResume || validImage) {
    cb(null, true);
  } else {
    cb(new Error('Only PDF resumes and JPG/PNG images are allowed'));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 },
});

module.exports = upload;
