import { Router } from 'express'

import {
  createDocument,
  getDocuments,
  getDocumentById,
  updateDocument,
  deleteDocument,
} from '../controllers/document.controller'

import { protect } from '../middleware/auth.middleware'

const router = Router()

router.use(protect)

router.post('/', createDocument)

router.get('/', getDocuments)

router.get('/:id', getDocumentById)

router.patch('/:id', updateDocument)

router.delete('/:id', protect, deleteDocument)

export default router