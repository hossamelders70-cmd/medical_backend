import { Record } from '../models/Record.js'
import { AuditLog } from '../models/AuditLog.js'

export const addRecord = async (req, res) => {
  const { patient_id, type, data } = req.body

  const record = await Record.create({ patient_id, type, data })
  await AuditLog.create({ user_id: req.user.id, role: req.user.role, patient_id, action: `ADD_${type}` })

  res.status(201).json({ message: 'Record added' })
}
