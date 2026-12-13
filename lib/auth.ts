'use server'

import { compare, hash } from 'bcryptjs'
import { eq } from 'drizzle-orm'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { db } from '@/db/Index'
import { usersTable } from '@/db/schema'
import { SESSION_COOKIE, sign } from '@/lib/session'

const LOGIN_PATTERN = /^[a-zA-Z0-9_-]{3,32}$/

async function openSession(login: string) {
  const cookieStore = await cookies()
  cookieStore.set(SESSION_COOKIE, `${login}.${sign(login)}`, {
    httpOnly: true, // illisible depuis le JavaScript de la page
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7, // une semaine
  })
}

export async function register(form: FormData) {
  const login = String(form.get('login') ?? '').trim()
  const password = String(form.get('password') ?? '')

  // Toujours valider les données qui viennent d'un formulaire
  if (!LOGIN_PATTERN.test(login) || password.length < 8) {
    redirect('/register?error=invalid')
  }

  const existing = await db
    .select({ id: usersTable.id })
    .from(usersTable)
    .where(eq(usersTable.login, login))
  if (existing.length > 0) {
    redirect('/register?error=taken')
  }

  await db.insert(usersTable).values({
    login,
    password: await hash(password, 10), // sel aléatoire + hash
  })
  await openSession(login)
  redirect('/')
}

export async function login(form: FormData) {
  const login = String(form.get('login') ?? '').trim()
  const password = String(form.get('password') ?? '')

  const users = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.login, login))
  const loggedIn =
    users.length > 0 ? await compare(password, users[0].password) : false

  if (!loggedIn) {
    redirect('/login?error=1')
  }
  await openSession(login)
  redirect('/')
}

export async function logout() {
  const cookieStore = await cookies()
  cookieStore.delete(SESSION_COOKIE)
  redirect('/')
}
