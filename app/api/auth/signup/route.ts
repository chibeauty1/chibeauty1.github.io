import { pool } from '@/lib/db'
import { hash } from 'bcryptjs'
import { cookies } from 'next/headers'

export async function POST(req: Request) {
  try {
    const { name, email, password } = await req.json()

    // Validate input
    if (!email || !password || !name) {
      return Response.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Check if user exists
    const existingUser = await pool.query(
      'SELECT id FROM "user" WHERE email = $1',
      [email]
    )

    if (existingUser.rows.length > 0) {
      return Response.json(
        { error: 'Email already registered' },
        { status: 409 }
      )
    }

    // Hash password
    const hashedPassword = await hash(password, 10)

    // Create user ID
    const userId = 'user_' + Math.random().toString(36).substr(2, 9)

    // Create user
    await pool.query(
      'INSERT INTO "user" (id, email, name, "emailVerified", role, "createdAt", "updatedAt") VALUES ($1, $2, $3, $4, $5, NOW(), NOW())',
      [userId, email, name, true, 'staff']
    )

    // Create account with hashed password
    const accountId = 'account_' + Math.random().toString(36).substr(2, 9)
    await pool.query(
      'INSERT INTO "account" (id, "userId", type, provider, "providerAccountId", password, "createdAt", "updatedAt") VALUES ($1, $2, $3, $4, $5, $6, NOW(), NOW())',
      [accountId, userId, 'Credentials', 'Credentials', email, hashedPassword]
    )

    // Create session
    const sessionId = 'session_' + Math.random().toString(36).substr(2, 9)
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days

    await pool.query(
      'INSERT INTO "session" (id, "userId", "expiresAt", "createdAt", "updatedAt") VALUES ($1, $2, $3, NOW(), NOW())',
      [sessionId, userId, expiresAt]
    )

    // Create response
    const response = Response.json({
      success: true,
      userId,
    })

    // Set session cookie
    const cookieStore = await cookies()
    cookieStore.set('auth.session', sessionId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production' || process.env.V0_RUNTIME_URL ? true : false,
      sameSite: process.env.NODE_ENV === 'development' ? 'none' : 'lax',
      maxAge: 7 * 24 * 60 * 60,
      path: '/',
    })

    return response
  } catch (error) {
    console.error('[v0] Sign-up error:', error)
    return Response.json(
      { error: 'Failed to create account' },
      { status: 500 }
    )
  }
}
