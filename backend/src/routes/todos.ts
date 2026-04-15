import { Router } from 'express'
import type { PrismaClient } from '@prisma/client'
import { requireAuth } from '../middleware/auth'
import TodoControllerFactory from '../controllers/todoController'

export default function (prisma: PrismaClient) {
  const router = Router()
  const ctrl = TodoControllerFactory(prisma)

  router.use(requireAuth)

  router.get('/', ctrl.list)
  router.get('/stats', ctrl.stats)
  router.post('/', ctrl.create)
  router.put('/:id', ctrl.update)
  router.delete('/:id', ctrl.remove)

  return router
}