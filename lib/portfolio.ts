'use server'

import { desc, eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { connection } from 'next/server'
import { db } from '@/db/Index'
import { projectsTable } from '@/db/schema'
import { requireUser } from '@/lib/session'

function readProjectForm(form: FormData) {
  const title = String(form.get('title') ?? '').trim()
  const description = String(form.get('description') ?? '').trim()
  const url = String(form.get('url') ?? '').trim()
  if (!title || !description) {
    throw new Error('Le titre et la description sont obligatoires.')
  }
  // On n'accepte que des liens http(s) (pas de javascript:...)
  if (url && !/^https?:\/\//.test(url)) {
    throw new Error('Le lien doit commencer par http:// ou https://')
  }
  return { title, description, url: url || null }
}

export async function getProjects() {
  await connection()
  return await db
    .select()
    .from(projectsTable)
    .orderBy(desc(projectsTable.createdAt))
}

export async function createProject(form: FormData) {
  await requireUser()
  await db.insert(projectsTable).values(readProjectForm(form))
  revalidatePath('/portfolio')
  redirect('/portfolio')
}

export async function deleteProject(id: number) {
  await requireUser()
  await db.delete(projectsTable).where(eq(projectsTable.id, id))
  revalidatePath('/portfolio')
  redirect('/portfolio')
}
