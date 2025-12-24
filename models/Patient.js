import mongoose from 'mongoose'

const patientSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    nationalId: {
      type: String,
      required: true,
      trim: true
    },

    age: {
      type: Number
    },

    gender: {
      type: String
    },

    phone: {
      type: String
    },

    address: {
      type: String
    }
  },
  { timestamps: true }
)

export default mongoose.model('Patient', patientSchema)