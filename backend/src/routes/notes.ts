import express from 'express';
import { createNote, deleteNote, getNoteById, getNotes, updateNote } from '../controllers/noteController';
import { isAuthenticated } from '../middleware/authMiddleware';

const router = express.Router();

router.use(isAuthenticated);

router.route('/').post(createNote).get(getNotes);
router.route('/:id').get(getNoteById).put(updateNote).delete(deleteNote);

export default router;