import express from 'express';
import { createPost, deletePost, getAllPost, getPostById, updatePost } from '../controller/postController.js';

const router = express.Router();

router.get('/', getAllPost);
router.get('/:id', getPostById);
router.post('/', createPost);
router.put('/:id', updatePost);
router.delete('/:id', deletePost);

export default router;