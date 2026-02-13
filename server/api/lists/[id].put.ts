import { z } from 'zod'
import prisma from '~/server/utils/prisma'

const schema = z.object({
  title: z.string().min(1).max(100).optional(),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
  icon: z.string().max(4).optional(),
})

export default defineEventHandler(async (event) => {
  const session = await requireUserSession(event)
  const id = getRouterParam(event, 'id')!
  const body = await readValidatedBody(event, schema.parse)

  const list = await prisma.list.findFirst({
    where: { id, userId: session.user.id },
  })

  if (!list) {
    throw createError({ statusCode: 404, message: 'List not found' })
  }

  const updated = await prisma.list.update({
    where: { id },
    data: body,
  })

  return updated
})
