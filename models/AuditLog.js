import mongoose from 'mongoose'

const auditLogSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  role: { type: String },
  patient_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient' },
  action: { type: String },
  created_at: { type: Date, default: Date.now }
})

export const AuditLog = mongoose.model('AuditLog', auditLogSchema)
