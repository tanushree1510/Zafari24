import express from 'express';
import {
  getExperiences,
  getExperience,
  createExperience,
  updateExperience,
  deleteExperience,
  getUserExperiences
} from '../controllers/experienceController.js';
import auth from '../middleware/auth.js';

const router = express.Router();

router.get('/', getExperiences);
router.get('/my-experiences', auth, getUserExperiences);
router.get('/:id', getExperience);
router.post('/', auth, createExperience);
router.put('/:id', auth, updateExperience);
router.delete('/:id', auth, deleteExperience);

export default router;