import type { PrismaClient, Prisma } from '@prisma/client'

type CreateTodoData = {
  text: string
  userId: string
  dueDate?: Date | null
  comment?: string | null
}


type UpdateTodoData = Partial<{ text: string; done: boolean; dueDate?: Date | null; comment?: string | null; priority?: string | null }>

export default function TodoService(prisma: PrismaClient) {
  return {
    async findAll(userId: string) {
      return prisma.todo.findMany({ where: { userId }, orderBy: { createdAt: 'desc' } })
    },

    async findById(id: string, userId: string) {
      return prisma.todo.findFirst({ where: { id, userId } })
    },

    async create(userId: string, text: string, dueDate?: Date | null, comment?: string | null, priority?: string | null) {
      const data: any = { text, userId }
      if (dueDate) data.dueDate = dueDate
      if (comment) data.comment = comment
      if (priority) data.priority = priority
      return prisma.todo.create({ data })
    },

    async update(id: string, userId: string, data: UpdateTodoData) {
      const updated = await prisma.todo.updateMany({ where: { id, userId }, data: data as Prisma.TodoUpdateManyMutationInput })
      if (updated.count === 0) return null
      return prisma.todo.findUnique({ where: { id } })
    },

    async remove(id: string, userId: string) {
      const deleted = await prisma.todo.deleteMany({ where: { id, userId } })
      return deleted.count > 0
    },

    async stats(userId: string) {
      const startOfToday = new Date()
      startOfToday.setHours(0, 0, 0, 0)

      const [completedToday, totalTasks, byPriority] = await Promise.all([
        prisma.todo.count({ where: { userId, done: true, updatedAt: { gte: startOfToday } } }),
        prisma.todo.count({ where: { userId } }),
        prisma.todo.groupBy({
          by: ['priority'] as unknown as Prisma.TodoScalarFieldEnum[],
          where: { userId },
          _count: { _all: true },
        }),
      ])

      const priorityCounts: Record<string, number> = { low: 0, medium: 0, high: 0 }
      for (const row of (byPriority as unknown) as Array<{ priority: string; _count: { _all: number } }>) {
        const key = String(row.priority)
        priorityCounts[key] = row._count._all
      }

      const completionRate = totalTasks === 0 ? 0 : (completedToday / totalTasks) * 100

      return {
        completedToday,
        totalTasks,
        completionRate,
        byPriority: priorityCounts,
      }
    },
  }
}