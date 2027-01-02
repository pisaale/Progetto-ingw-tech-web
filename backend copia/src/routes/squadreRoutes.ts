import { Router } from 'express';
import { authMiddleware } from '../middleware/authMiddleware';
import {
  getSquadre,
  getSquadraById,
  createSquadra,
  deleteSquadra,
} from '../controllers/squadreController';

const router = Router();

router.use(authMiddleware);

router.get('/', getSquadre);
router.get('/:id', getSquadraById);
router.post('/', createSquadra);
router.delete('/:id', deleteSquadra);

export default router;
