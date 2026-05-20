import expres from 'express';
import multer from 'multer';

import { getPredictResult } from './controller.js';

const upload = multer();
const router = expres.Router();

router.post('/predict', upload.any(), getPredictResult);

export default router;