import Patient from '../models/Patient.js'

// GET
export const getPatients = async (req, res) => {
  try {
    const patients = await Patient.find()
    res.json(patients)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
}

// POST
export const addPatient = async (req, res) => {
  try {
    const { name, nationalId, age, gender, phone, address } = req.body

    if (!name || !nationalId) {
      return res
        .status(400)
        .json({ message: 'Name & National ID required' })
    }

    const patient = await Patient.create({
      name,
      nationalId,
      age,
      gender,
      phone,
      address
    })

    res.status(201).json(patient)
  } catch (error) {
    console.error('❌ Add Patient Error:', error)
    res.status(500).json({ message: 'Server error' })
  }
}

// PUT
export const updatePatient = async (req, res) => {
  try {
    const updated = await Patient.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )
    res.json(updated)
  } catch (error) {
    res.status(400).json({ message: 'Update failed' })
  }
}

// DELETE
export const deletePatient = async (req, res) => {
  try {
    await Patient.findByIdAndDelete(req.params.id)
    res.json({ message: 'Patient deleted' })
  } catch (error) {
    res.status(400).json({ message: 'Delete failed' })
  }
}