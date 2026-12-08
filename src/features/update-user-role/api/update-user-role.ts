"use server"

import { revalidatePath } from "next/cache"
import { prisma } from "@/shared/server/db/prisma"
import { USER_ROLES, type UserRole } from "@/entities/user"
import { requireAdmin } from "@/entities/user/server"
import type { UpdateUserRoleResult } from "../model/types"

export const updateUserRole = async (
  userId: string,
  role: UserRole
): Promise<UpdateUserRoleResult> => {
  const admin = await requireAdmin()
  if (!admin) {
    return { success: false, error: "Insufficient permissions" }
  }

  if (!USER_ROLES.includes(role)) {
    return { success: false, error: "Invalid role" }
  }

  if (admin.id === userId) {
    return { success: false, error: "You cannot change your own role" }
  }

  const target = await prisma.user.findUnique({
    where: { id: userId },
    select: { role: true, username: true, telegramId: true },
  })

  if (!target) {
    return { success: false, error: "User not found" }
  }

  await prisma.$transaction([
    prisma.user.update({
      where: { id: userId },
      data: { role },
    }),
    prisma.roleChangeLog.create({
      data: {
        targetId: userId,
        targetUsername: target.username ?? target.telegramId,
        changedById: admin.id,
        fromRole: target.role,
        toRole: role,
      },
    }),
  ])

  revalidatePath("/admin")

  return { success: true }
}
