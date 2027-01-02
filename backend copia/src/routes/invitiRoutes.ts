import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware';
import {
  createInvito,
  getInvitiRicevuti,
  rispondiInvito,
} from '../controllers/invitiController';

const router = Router();

router.use(authMiddleware);

router.post('/', createInvito);
router.get('/', getInvitiRicevuti);
router.patch('/:id', rispondiInvito);

export default router;
