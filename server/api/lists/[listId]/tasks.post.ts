import { z } from 'zod'
import prisma from '~/server/utils/prisma'

const schema = z.object({
  title: z.string().min(1, 'Title is required').max(500),
  note: z.string().max(2000).optional(),
  dueDate: z.string().datetime().optional(),
  priority: z.enum(['none', 'low', 'medium', 'high']).default('none'),
})

export default defineEventHandler(async (event) => {
  const session = await requireUserSession(event)
  const listId = getRouterParam(event, 'listId')!
  const body = await readValidatedBody(event, schema.parse)

  const list = await prisma.list.findFirst({
    where: { id: listId, userId: session.user.id },
  })

  if (!list) {
    throw createError({ statusCode: 404, message: 'List not found' })
  }

  const maxPosition = await prisma.task.aggregate({
    where: { listId },
    _max: { position: true },
  })

  const task = await prisma.task.create({
    data: {
      listId,
      title: body.title,
      note: body.note,
      dueDate: body.dueDate ? new Date(body.dueDate) : undefined,
      priority: body.priority,
      position: (maxPosition._max.position ?? -1) + 1,
    },
  })

  return task
})
