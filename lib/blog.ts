'use server'

import { desc, eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { connection } from 'next/server'
import { db } from '@/db/Index'
import { postsTable } from '@/db/schema'
import { requireUser } from '@/lib/session'

// Toujours valider les données qui viennent d'un formulaire
function readPostForm(form: FormData) {
  const title = String(form.get('title') ?? '').trim()
  const content = String(form.get('content') ?? '').trim()
  if (!title || !content) {
    throw new Error('Le titre et le contenu sont obligatoires.')
  }
  return { title, content }
}

export async function getPosts() {
  // Les données changent à chaque requête : on empêche Next.js
  // de les figer au moment du build (cacheComponents est activé)
  await connection()
  return await db.select().from(postsTable).orderBy(desc(postsTable.createdAt))
}

export async function getPost(id: number) {
  await connection()
  if (!Number.isInteger(id)) return null
  const posts = await db.select().from(postsTable).where(eq(postsTable.id, id))
  return posts[0] ?? null
}

export async function createPost(form: FormData) {
  await requireUser()
  const [post] = await db
    .insert(postsTable)
    .values(readPostForm(form))
    .returning({ id: postsTable.id })
  revalidatePath('/blog')
  redirect(`/blog/${post.id}`)
}

export async function editPost(form: FormData) {
  await requireUser()
  const id = Number(form.get('id'))
  await db
    .update(postsTable)
    .set(readPostForm(form))
    .where(eq(postsTable.id, id))
  revalidatePath('/blog')
  redirect(`/blog/${id}`)
}

export async function deletePost(id: number) {
  await requireUser()
  await db.delete(postsTable).where(eq(postsTable.id, id))
  revalidatePath('/blog')
  redirect('/blog')
}
