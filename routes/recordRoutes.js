import express from 'express'
import { addRecord } from '../controllers/recordController.js'
import auth from '../middlewares/auth.js'
import { role } from '../middlewares/role.js'

const router = express.Router()

router.post(
  '/',
  auth,
  role('Doctor', 'Lab'),
  addRecord
)

export default router
