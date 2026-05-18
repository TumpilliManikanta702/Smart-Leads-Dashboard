import { Router } from 'express';
import {
  getLeads,
  getLead,
  createLead,
  updateLead,
  deleteLead,
} from '../controllers/lead.controller';
import { protect, authorize } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';
import { createLeadSchema, updateLeadSchema } from '../validators/lead.validator';

const router = Router();

router.use(protect);

router
  .route('/')
  .get(getLeads)
  .post(validate(createLeadSchema), createLead);

router
  .route('/:id')
  .get(getLead)
  .put(validate(updateLeadSchema), updateLead)
  .delete(authorize('Admin'), deleteLead);

export default router;
