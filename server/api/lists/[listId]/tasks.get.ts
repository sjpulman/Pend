import prisma from '~/server/utils/prisma'

export default defineEventHandler(async (event) => {
  const session = await requireUserSession(event)
  const listId = getRouterParam(event, 'listId')!

  const list = await prisma.list.findFirst({
    where: { id: listId, userId: session.user.id },
  })

  if (!list) {
    throw createError({ statusCode: 404, message: 'List not found' })
  }

  const tasks = await prisma.task.findMany({
    where: { listId },
    orderBy: { position: 'asc' },
  })

  return tasks
})
