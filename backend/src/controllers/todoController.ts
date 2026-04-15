import type { Request, Response } from 'express'
import type { PrismaClient } from '@prisma/client'
import TodoServiceFactory from '../services/todoService'

export default function TodoController(prisma: PrismaClient) {
  const svc = TodoServiceFactory(prisma)

  return {
    async list(req: Request & { userId?: string }, res: Response) {
      const todos = await svc.findAll(req.userId!)
      res.json(todos)
    },

    async create(req: Request & { userId?: string }, res: Response) {
      const { text, dueDate, comment, priority } = req.body
      if (!text) return res.status(400).json({ message: 'Missing text' })
      const due = dueDate ? new Date(dueDate) : undefined
      const todo = await svc.create(req.userId!, text, due, comment, priority)
      res.json(todo)
    },

    async update(req: Request & { userId?: string }, res: Response) {
      const { id } = req.params
      const { text, done, dueDate, comment, priority } = req.body
      const payload: Partial<{ text: string; done: boolean; dueDate?: Date | null; comment?: string | null; priority?: string | null }> = {}
      if (text !== undefined) payload.text = String(text)
      if (done !== undefined) payload.done = Boolean(done)
      if (dueDate !== undefined) payload.dueDate = dueDate ? new Date(dueDate) : null
      if (comment !== undefined) payload.comment = comment === null ? null : String(comment)
      if (priority !== undefined) payload.priority = priority === null ? null : String(priority)
      const todo = await svc.update(id, req.userId!, payload)
      if (!todo) return res.status(404).json({ message: 'Not found' })
      res.json(todo)
    },

    async remove(req: Request & { userId?: string }, res: Response) {
      const { id } = req.params
      const ok = await svc.remove(id, req.userId!)
      if (!ok) return res.status(404).json({ message: 'Not found' })
      res.json({ ok: true })
    },

    async stats(req: Request & { userId?: string }, res: Response) {
      const data = await svc.stats(req.userId!)
      res.json(data)
    },
  }
}