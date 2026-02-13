import { z } from 'zod'
import prisma from '~/server/utils/prisma'

const schema = z.object({
  title: z.string().min(1, 'Title is required').max(100),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/).default('#D97706'),
  icon: z.string().max(4).default('📋'),
})

export default defineEventHandler(async (event) => {
  const session = await requireUserSession(event)
  const body = await readValidatedBody(event, schema.parse)

  const maxPosition = await prisma.list.aggregate({
    where: { userId: session.user.id },
    _max: { position: true },
  })

  const list = await prisma.list.create({
    data: {
      userId: session.user.id,
      title: body.title,
      color: body.color,
      icon: body.icon,
      position: (maxPosition._max.position ?? -1) + 1,
    },
  })

  return list
})
