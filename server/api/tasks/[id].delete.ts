import prisma from '~/server/utils/prisma'

export default defineEventHandler(async (event) => {
  const session = await requireUserSession(event)
  const id = getRouterParam(event, 'id')!

  const task = await prisma.task.findFirst({
    where: { id },
    include: { list: { select: { userId: true } } },
  })

  if (!task || task.list.userId !== session.user.id) {
    throw createError({ statusCode: 404, message: 'Task not found' })
  }

  await prisma.task.delete({ where: { id } })

  return { success: true }
})
