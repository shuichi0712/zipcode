import { Router } from 'express';
import { createMember, getAllMembers } from '../controllers/memberController';

const router = Router();

router.post('/members', createMember);
router.get('/members', getAllMembers);

export default router;
