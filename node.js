import express from 'express';
import fileUpload from 'express-fileupload';
import { v2 as cloudinary } from 'cloudinary';
import cors from 'cors';
import path from 'path';

const app = express();
app.use(cors());
app.use(fileUpload({ useTempFiles: true }));
app.use(express.static(path.join(__dirname, 'public')));

cloudinary.config({
  cloud_name: 'dmsa2rfuw',
  api_key: '457883466884857',
  api_secret: '<t8ENSHzSdl6svJgbGhXnusazTWk>'
});

// Upload endpoint
app.post('/upload', async (req, res) => {
  try {
    const file = req.files.video;
    const result = await cloudinary.uploader.upload(file.tempFilePath, {
      resource_type: 'video',
      folder: 'animehub'
    });
    res.json({ url: result.secure_url });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => console.log('Server running at http://localhost:3000'));
