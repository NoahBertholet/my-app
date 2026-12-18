'use server'

import { asc, eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { connection } from 'next/server'
import { db } from '@/db/index'
import { cvEntriesTable } from '@/db/schema'
import { requireUser } from '@/lib/session'

const SECTIONS = ['formation', 'experience']

function readEntryForm(form: FormData) {
  const section = String(form.get('section') ?? '')
  const title = String(form.get('title') ?? '').trim()
  const employer = String(form.get('employer') ?? '').trim()
  const date = String(form.get('date') ?? '').trim()
  const description = String(form.get('description') ?? '').trim()
  const position = Number(form.get('position') ?? 0)
  if (!SECTIONS.includes(section) || !title || !employer || !date) {
    throw new Error('Section, titre, organisme et date sont obligatoires.')
  }
  return {
    section,
    title,
    employer,
    date,
    description,
    position: Number.isInteger(position) ? position : 0,
  }
}

function done() {
  revalidatePath('/cv')
  redirect('/cv/edit')
}

export async function getCvEntries() {
  await connection()
  return await db
    .select()
    .from(cvEntriesTable)
    .orderBy(asc(cvEntriesTable.position), asc(cvEntriesTable.id))
}

export async function addCvEntry(form: FormData) {
  await requireUser()
  await db.insert(cvEntriesTable).values(readEntryForm(form))
  done()
}

export async function editCvEntry(form: FormData) {
  await requireUser()
  const id = Number(form.get('id'))
  await db
    .update(cvEntriesTable)
    .set(readEntryForm(form))
    .where(eq(cvEntriesTable.id, id))
  done()
}

export async function deleteCvEntry(id: number) {
  await requireUser()
  await db.delete(cvEntriesTable).where(eq(cvEntriesTable.id, id))
  done()
}

// Remplit le CV avec le contenu qui était écrit en dur avant la base de données
export async function importDefaultCv() {
  await requireUser()
  const existing = await db
    .select({ id: cvEntriesTable.id })
    .from(cvEntriesTable)
  if (existing.length === 0) {
    await db.insert(cvEntriesTable).values([
      {
        section: 'formation',
        title: 'Bachelier en sciences de l’ingénieur industriel',
        employer: 'ECAM, Bruxelles',
        date: '2024 – aujourd’hui',
        description: '3e année, option électronique et informatique.',
        position: 1,
      },
      {
        section: 'formation',
        title: 'Faculté polytechnique',
        employer: 'École royale militaire',
        date: '2023 – 2024',
        description: '52 crédits ECTS obtenus.',
        position: 2,
      },
      {
        section: 'formation',
        title: 'Année préparatoire',
        employer: 'DPERM, Saffraanberg',
        date: '2022 – 2023',
        position: 3,
      },
      {
        section: 'formation',
        title: 'Enseignement secondaire',
        employer: 'Collège Notre-Dame de la Paix, Namur',
        date: '2016 – 2022',
        position: 4,
      },
      {
        section: 'experience',
        title: 'Candidat officier',
        employer: 'Défense belge – École royale militaire',
        date: 'Depuis août 2023',
        description:
          'Période d’instruction militaire de 6 semaines (2023)\nCamps d’été de 4 semaines (2024 et 2026)\nCamp d’hiver de 2 semaines (2024)',
        position: 1,
      },
    ])
  }
  done()
}
