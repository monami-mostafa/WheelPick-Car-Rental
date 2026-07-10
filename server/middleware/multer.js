import multer from "multer";
import path from "path";

// Storage configuration
const storage = multer.diskStorage({
  // Folder to save uploaded files
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // 👈 make sure 'uploads' folder exists in your project root
  },

  // File naming convention
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // e.g., 1693849339.png
  },
});

const upload = multer({ storage });

export default upload;
