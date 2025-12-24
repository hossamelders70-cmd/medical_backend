import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import http from 'http'
import { Server } from 'socket.io'
import { connectDB } from './config/db.js'

import authRoutes from './routes/authRoutes.js'
import patientRoutes from './routes/patientRoutes.js'
import recordRoutes from './routes/recordRoutes.js'
import usersRoutes from './routes/users.js'   // ✅ هنا فوق

dotenv.config()
connectDB()

const app = express()
const server = http.createServer(app)
const io = new Server(server, {
  cors: { origin: '*' }
})

app.use(cors())
app.use(express.json())

// SOCKET.IO
io.on('connection', socket => {
  console.log('🔌 Client Connected')
})

// ROUTES
app.use('/api/auth', authRoutes)
app.use('/api/patients', patientRoutes)
app.use('/api/records', recordRoutes)
app.use('/api/users', usersRoutes)   // ✅ هنا مع باقي الروتس

const PORT = process.env.PORT || 5000
server.listen(PORT, () =>
  console.log(`🚀 Backend running on port ${PORT}`)
)