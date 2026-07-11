import multer from "multer";

// Stores uploaded product images in memory-friendly disk storage with original filenames
const storage = multer.diskStorage({
  filename: function (req, file, callback) {
    callback(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

export default upload;
