'use server'

import { db } from '@/lib/db'
import { churches, members, followUps, activities } from '@/lib/db/schema'
import { and, eq, desc } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { requirePermission, getCurrentUser } from '@/lib/auth-utils'
import { cookies } from 'next/headers'
import { pool } from '@/lib/db'

// Helper to get user ID from session
async function getUserId() {
  const cookieStore = await cookies()
  const sessionId = cookieStore.get('auth.session')?.value

  if (!sessionId) throw new Error('Unauthorized')

  const result = await pool.query(
    'SELECT "userId" FROM "session" WHERE id = $1 AND "expiresAt" > NOW()',
    [sessionId]
  )

  if (result.rows.length === 0) throw new Error('Unauthorized')
  return result.rows[0].userId
}

// Church actions
export async function getChurches() {
  const user = await getCurrentUser()
  if (!user) throw new Error('Unauthorized')
  return db
    .select()
    .from(churches)
    .where(eq(churches.userId, user.userId))
    .orderBy(desc(churches.createdAt))
}

export async function createChurch(data: {
  name: string
  location: string
  address?: string
  phone?: string
  email?: string
}) {
  const user = await requirePermission('manage_churches')
  const result = await db
    .insert(churches)
    .values({
      ...data,
      userId: user.userId,
    })
    .returning()
  
  await db.insert(activities).values({
    userId: user.userId,
    churchId: result[0].id,
    type: 'church_created',
    description: `Created new church: ${data.name}`,
  })
  
  revalidatePath('/')
  return result[0]
}

export async function updateChurch(
  id: number,
  data: {
    name?: string
    location?: string
    address?: string
    phone?: string
    email?: string
  }
) {
  const user = await requirePermission('manage_churches')
  const result = await db
    .update(churches)
    .set({ ...data, updatedAt: new Date() })
    .where(and(eq(churches.id, id), eq(churches.userId, user.userId)))
    .returning()
  
  revalidatePath('/')
  return result[0]
}

export async function deleteChurch(id: number) {
  const user = await requirePermission('manage_churches')
  await db
    .delete(churches)
    .where(and(eq(churches.id, id), eq(churches.userId, user.userId)))
  
  revalidatePath('/')
}

// Member actions
export async function getMembers(churchId?: number) {
  const userId = await getUserId()
  let query = db
    .select()
    .from(members)
    .where(eq(members.userId, userId))

  if (churchId) {
    query = db
      .select()
      .from(members)
      .where(and(eq(members.userId, userId), eq(members.churchId, churchId)))
  }

  return query.orderBy(desc(members.createdAt))
}

export async function addMember(data: {
  churchId: number
  firstName: string
  lastName: string
  email?: string
  phone?: string
  isFirstTimer: boolean
}) {
  const userId = await getUserId()
  const result = await db
    .insert(members)
    .values({
      ...data,
      userId,
      status: 'pending',
      joinDate: new Date(),
    })
    .returning()

  const fullName = `${data.firstName} ${data.lastName}`
  const memberType = data.isFirstTimer ? 'first-timer' : 'member'
  
  await db.insert(activities).values({
    userId,
    memberId: result[0].id,
    churchId: data.churchId,
    type: 'member_added',
    description: `Added new ${memberType}: ${fullName}`,
  })

  // Update church counts
  const church = await db
    .select()
    .from(churches)
    .where(eq(churches.id, data.churchId))
    .limit(1)

  if (church.length > 0) {
    await db
      .update(churches)
      .set({
        totalMembers: (church[0].totalMembers || 0) + 1,
        firstTimersCount: data.isFirstTimer
          ? (church[0].firstTimersCount || 0) + 1
          : church[0].firstTimersCount,
        updatedAt: new Date(),
      })
      .where(eq(churches.id, data.churchId))
  }

  revalidatePath('/')
  return result[0]
}

export async function updateMemberStatus(
  memberId: number,
  status: string
) {
  const userId = await getUserId()
  const result = await db
    .update(members)
    .set({ status, updatedAt: new Date() })
    .where(and(eq(members.id, memberId), eq(members.userId, userId)))
    .returning()

  if (result.length > 0) {
    await db.insert(activities).values({
      userId,
      memberId,
      type: 'status_updated',
      description: `Updated member status to: ${status}`,
    })
  }

  revalidatePath('/')
  return result[0]
}

export async function deleteMember(memberId: number) {
  const userId = await getUserId()
  
  const member = await db
    .select()
    .from(members)
    .where(and(eq(members.id, memberId), eq(members.userId, userId)))
    .limit(1)

  if (member.length > 0) {
    // Update church counts
    const church = await db
      .select()
      .from(churches)
      .where(eq(churches.id, member[0].churchId))
      .limit(1)

    if (church.length > 0) {
      await db
        .update(churches)
        .set({
          totalMembers: Math.max(0, (church[0].totalMembers || 0) - 1),
          firstTimersCount: member[0].isFirstTimer
            ? Math.max(0, (church[0].firstTimersCount || 0) - 1)
            : church[0].firstTimersCount,
          updatedAt: new Date(),
        })
        .where(eq(churches.id, member[0].churchId))
    }
  }

  await db
    .delete(members)
    .where(and(eq(members.id, memberId), eq(members.userId, userId)))

  revalidatePath('/')
}

// Follow-up actions
export async function getFollowUps(memberId?: number) {
  const userId = await getUserId()
  let query = db
    .select()
    .from(followUps)
    .where(eq(followUps.userId, userId))

  if (memberId) {
    query = db
      .select()
      .from(followUps)
      .where(and(eq(followUps.userId, userId), eq(followUps.memberId, memberId)))
  }

  return query.orderBy(desc(followUps.followUpDate))
}

export async function scheduleFollowUp(data: {
  memberId: number
  followUpDate: Date
  status: string
  notes?: string
  contactMethod?: string
}) {
  const userId = await getUserId()
  const result = await db
    .insert(followUps)
    .values({
      ...data,
      userId,
    })
    .returning()

  await db.insert(activities).values({
    userId,
    memberId: data.memberId,
    type: 'followup_scheduled',
    description: `Scheduled follow-up for member`,
  })

  revalidatePath('/')
  return result[0]
}

export async function updateFollowUp(
  followUpId: number,
  data: {
    status?: string
    notes?: string
    contactMethod?: string
  }
) {
  const userId = await getUserId()
  const result = await db
    .update(followUps)
    .set({ ...data, updatedAt: new Date() })
    .where(and(eq(followUps.id, followUpId), eq(followUps.userId, userId)))
    .returning()

  revalidatePath('/')
  return result[0]
}

// Activity actions
export async function getActivities() {
  const userId = await getUserId()
  return db
    .select()
    .from(activities)
    .where(eq(activities.userId, userId))
    .orderBy(desc(activities.createdAt))
    .limit(20)
}

// Dashboard stats
export async function getDashboardStats() {
  const userId = await getUserId()

  const churchList = await db
    .select()
    .from(churches)
    .where(eq(churches.userId, userId))

  const memberList = await db
    .select()
    .from(members)
    .where(eq(members.userId, userId))

  const firstTimers = memberList.filter((m) => m.isFirstTimer).length
  const pendingFollowUps = await db
    .select()
    .from(followUps)
    .where(
      and(
        eq(followUps.userId, userId),
        eq(followUps.status, 'pending')
      )
    )

  return {
    totalChurches: churchList.length,
    totalMembers: memberList.length,
    firstTimers,
    pendingFollowUps: pendingFollowUps.length,
    churchStats: churchList,
  }
}
