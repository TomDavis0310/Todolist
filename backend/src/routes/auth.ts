import { Router } from 'express'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import type { PrismaClient } from '@prisma/client'

export default function (prisma: PrismaClient) {
  const router = Router()
  const secret = process.env.JWT_SECRET || 'dev_secret'

  router.post('/register', async (req, res) => {
    const { username, password } = req.body
    if (!username || !password) return res.status(400).json({ message: 'Missing' })
    const exists = await prisma.user.findUnique({ where: { username } })
    if (exists) return res.status(400).json({ message: 'User exists' })
    const hashed = await bcrypt.hash(password, 10)
    const user = await prisma.user.create({ data: { username, password: hashed } })
    const token = jwt.sign({ userId: user.id }, secret)
    res.json({ token, user: { id: user.id, username: user.username } })
  })

  router.post('/login', async (req, res) => {
    const { username, password } = req.body
    const user = await prisma.user.findUnique({ where: { username } })
    if (!user) return res.status(401).json({ message: 'Invalid' })
    const ok = await bcrypt.compare(password, user.password)
    if (!ok) return res.status(401).json({ message: 'Invalid' })
    const token = jwt.sign({ userId: user.id }, secret)
    res.json({ token, user: { id: user.id, username: user.username } })
  })

  return router
}
