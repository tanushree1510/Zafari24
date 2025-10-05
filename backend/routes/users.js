import express from 'express';
import { registerUser, loginUser, getUserProfile } from '../controllers/userController.js';
import auth from '../middleware/auth.js';
import User from '../models/User.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/profile', auth, getUserProfile);

export default router;

router.get('/', async (req, res) => {
  try {
    const users = await User.find(); // fetch all users
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Something went wrong!" });
  }
});
