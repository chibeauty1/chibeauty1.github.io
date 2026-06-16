import { pool } from '@/lib/db'
import { compare } from 'bcryptjs'
import { cookies } from 'next/headers'

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json()

    if (!email || !password) {
      return Response.json(
        { error: 'Missing email or password' },
        { status: 400 }
      )
    }

    // Find user
    const userResult = await pool.query(
      'SELECT id, email, name FROM "user" WHERE email = $1',
      [email]
    )

    if (userResult.rows.length === 0) {
      return Response.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }

    const user = userResult.rows[0]

    // Find account with password
    const accountResult = await pool.query(
      'SELECT password FROM "account" WHERE "userId" = $1 AND password IS NOT NULL',
      [user.id]
    )

    if (accountResult.rows.length === 0) {
      return Response.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }

    const account = accountResult.rows[0]

    // Verify password
    const isPasswordValid = await compare(password, account.password)

    if (!isPasswordValid) {
      return Response.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }

    // Create session
    const sessionId = 'session_' + Math.random().toString(36).substr(2, 9)
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days

    await pool.query(
      'INSERT INTO "session" (id, "userId", "expiresAt", "createdAt", "updatedAt") VALUES ($1, $2, $3, NOW(), NOW())',
      [sessionId, user.id, expiresAt]
    )

    // Create response with redirect
    const response = Response.json({
      success: true,
      userId: user.id,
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
    console.error('[v0] Sign-in error:', error)
    return Response.json(
      { error: 'Failed to sign in' },
      { status: 500 }
    )
  }
}
