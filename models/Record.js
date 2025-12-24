import mongoose from 'mongoose'

const recordSchema = new mongoose.Schema({
  patient_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
  type: { type: String, required: true },
  data: { type: String, required: true }
})

export const Record = mongoose.model('Record', recordSchema)
