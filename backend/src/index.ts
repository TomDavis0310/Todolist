import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { PrismaClient } from '@prisma/client'
import authRoutes from './routes/auth'
import todoRoutes from './routes/todos'

dotenv.config()
const app = express()
const prisma = new PrismaClient()

// Ensure required env vars are present in non-development environments
if (!process.env.JWT_SECRET) {
	console.error('FATAL: Missing JWT_SECRET environment variable. Set JWT_SECRET in your environment.')
	process.exit(1)
}

app.use(cors())
app.use(express.json())

app.use('/api/auth', authRoutes(prisma))
app.use('/api/todos', todoRoutes(prisma))

const PORT = process.env.PORT || 4000
app.listen(PORT, () => console.log(`API listening on ${PORT}`))

export default app
