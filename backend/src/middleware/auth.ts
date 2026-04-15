import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'

interface JwtPayload {
  userId?: string
  iat?: number
  exp?: number
}

export function requireAuth(req: Request & { userId?: string }, res: Response, next: NextFunction) {
  if (req.method === 'OPTIONS') return next()

  const auth = String(req.headers.authorization || '')
  if (!auth.startsWith('Bearer ')) return res.status(401).json({ message: 'No token' })
  const token = auth.split(' ')[1]
  try {
    const secret = process.env.JWT_SECRET
    if (!secret) return res.status(500).json({ message: 'Server misconfigured' })
    const payload = jwt.verify(token, secret) as JwtPayload
    if (!payload || !payload.userId) return res.status(401).json({ message: 'Invalid token' })
    req.userId = payload.userId
    next()
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' })
  }
}
