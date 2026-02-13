import prisma from '~/server/utils/prisma'

export default defineEventHandler(async (event) => {
  const session = await requireUserSession(event)

  const lists = await prisma.list.findMany({
    where: { userId: session.user.id },
    orderBy: { position: 'asc' },
    include: {
      _count: { select: { tasks: true } },
    },
  })

  return lists.map((list) => ({
    ...list,
    taskCount: list._count.tasks,
    _count: undefined,
  }))
})
