import { z } from 'zod'
import prisma from '~/server/utils/prisma'

const schema = z.object({
  ids: z.array(z.string()),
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

  const tasks = await prisma.task.findMany({
    where: { listId },
    select: { id: true },
  })

  const taskIds = new Set(tasks.map((t) => t.id))
  if (!body.ids.every((id) => taskIds.has(id))) {
    throw createError({ statusCode: 400, message: 'Invalid task IDs' })
  }

  await prisma.$transaction(
    body.ids.map((id, index) =>
      prisma.task.update({ where: { id }, data: { position: index } })
    )
  )

  return { success: true }
})
