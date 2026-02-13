import prisma from '~/server/utils/prisma'

export default defineEventHandler(async (event) => {
  const session = await requireUserSession(event)
  const id = getRouterParam(event, 'id')!

  const list = await prisma.list.findFirst({
    where: { id, userId: session.user.id },
  })

  if (!list) {
    throw createError({ statusCode: 404, message: 'List not found' })
  }

  await prisma.list.delete({ where: { id } })

  return { success: true }
})
