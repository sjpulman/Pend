import { z } from 'zod'
import prisma from '~/server/utils/prisma'

const schema = z.object({
  ids: z.array(z.string()),
})

export default defineEventHandler(async (event) => {
  const session = await requireUserSession(event)
  const body = await readValidatedBody(event, schema.parse)

  const lists = await prisma.list.findMany({
    where: { userId: session.user.id },
    select: { id: true },
  })

  const userListIds = new Set(lists.map((l) => l.id))
  if (!body.ids.every((id) => userListIds.has(id))) {
    throw createError({ statusCode: 400, message: 'Invalid list IDs' })
  }

  await prisma.$transaction(
    body.ids.map((id, index) =>
      prisma.list.update({ where: { id }, data: { position: index } })
    )
  )

  return { success: true }
})
