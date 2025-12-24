import bcrypt from 'bcrypt'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import User from './models/User.js'   // غالبًا default export

dotenv.config()

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log('✅ MongoDB Connected for seeding')

    const existing = await User.findOne({ email: 'admin@system.com' })

    if (!existing) {
      const hashedPassword = await bcrypt.hash('admin123', 10)

      await User.create({
        name: 'System Admin',
        email: 'admin@system.com',
        password: hashedPassword,
        role: 'admin'   // ⚠ lowercase
      })

      console.log('✅ Admin user created')
    } else {
      console.log('ℹ️ Admin already exists')
    }

    process.exit(0)
  } catch (err) {
    console.error('❌ Seeding error:', err)
    process.exit(1)
  }
}

seedDatabase()
