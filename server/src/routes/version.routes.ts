import { Router } from 'express'

import {
  createVersion,
  getVersions,
  restoreVersion,
} from '../controllers/version.controller'

import { protect } from '../middleware/auth.middleware'

const router = Router()

router.use(protect)

router.post(
  '/:documentId',
  createVersion
)

router.get(
  '/:documentId',
  getVersions
)

router.post(
  '/restore/:versionId',
  restoreVersion
)

export default router