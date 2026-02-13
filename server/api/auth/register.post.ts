import { z } from 'zod'
import prisma from '~/server/utils/prisma'

const schema = z.object({
  name: z.string().min(1, 'Name is required').max(100),
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
})

export default defineEventHandler(async (event) => {
  const body = await readValidatedBody(event, schema.parse)

  const existing = await prisma.user.findUnique({
    where: { email: body.email },
  })

  if (existing) {
    throw createError({ statusCode: 409, message: 'An account with this email already exists' })
  }

  const passwordHash = await hashPassword(body.password)

  const user = await prisma.user.create({
    data: {
      name: body.name,
      email: body.email,
      passwordHash,
    },
  })

  await setUserSession(event, {
    user: { id: user.id, email: user.email, name: user.name },
    loggedInAt: Date.now(),
  })

  return { user: { id: user.id, email: user.email, name: user.name } }
})
