import express from 'express'
const router = express.Router()

router.get('/', (req, res) => {
  res.json([
    { _id: 1, name: 'Admin', email: 'admin@test.com' },
    { _id: 2, name: 'Doctor', email: 'doctor@test.com' }
  ])
})

export default router