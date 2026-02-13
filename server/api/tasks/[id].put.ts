import { z } from 'zod'
import prisma from '~/server/utils/prisma'

const schema = z.object({
  title: z.string().min(1).max(500).optional(),
  note: z.string().max(2000).nullable().optional(),
  completed: z.boolean().optional(),
  dueDate: z.string().datetime().nullable().optional(),
  priority: z.enum(['none', 'low', 'medium', 'high']).optional(),
})

export default defineEventHandler(async (event) => {
  const session = await requireUserSession(event)
  const id = getRouterParam(event, 'id')!
  const body = await readValidatedBody(event, schema.parse)

  const task = await prisma.task.findFirst({
    where: { id },
    include: { list: { select: { userId: true } } },
  })

  if (!task || task.list.userId !== session.user.id) {
    throw createError({ statusCode: 404, message: 'Task not found' })
  }

  const data: any = { ...body }

  if (body.completed !== undefined) {
    data.completedAt = body.completed ? new Date() : null
  }

  if (body.dueDate !== undefined) {
    data.dueDate = body.dueDate ? new Date(body.dueDate) : null
  }

  const updated = await prisma.task.update({
    where: { id },
    data,
  })

  return updated
})
