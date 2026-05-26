import { Router } from 'express'

import {
  addCollaborator,
  getCollaborators,
} from '../controllers/collaboration.controller'

import { protect } from '../middleware/auth.middleware'

const router = Router()

router.use(protect)

router.post(
  '/:documentId',
  addCollaborator
)

router.get(
  '/:documentId',
  getCollaborators
)

export default router