import Link from 'next/link'
import CVEntry from '@/components/CVEntry'
import { getCvEntries } from '@/lib/cv'
import { getCurrentUser } from '@/lib/session'

const sections = [
  { key: 'formation', title: 'Formation' },
  { key: 'experience', title: 'Expérience' },
]

export default async function CVPage() {
  const entries = await getCvEntries()
  const user = await getCurrentUser()

  return (
    <>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h1 className="text-3xl font-bold">Noah Bertholet</h1>
        {user && (
          <Link
            href="/cv/edit"
            className="self-start rounded border border-slate-300 px-4 py-2 font-medium hover:bg-slate-100 dark:border-slate-600 dark:hover:bg-slate-800"
          >
            Modifier le CV
          </Link>
        )}
      </div>
      <p className="mt-2 text-slate-600 dark:text-slate-400">
        Élève ingénieur industriel en électronique et informatique, candidat
        officier à l’École royale militaire. Objectif : la cybersécurité au
        Cyber Command de la Défense belge.
      </p>

      {entries.length === 0 && (
        <p className="mt-10 text-slate-500">Le CV n’est pas encore rempli.</p>
      )}

      {sections.map((section) => {
        const sectionEntries = entries.filter((e) => e.section === section.key)
        if (sectionEntries.length === 0) return null
        return (
          <section key={section.key} className="mt-10">
            <h2 className="mb-4 text-2xl font-semibold">{section.title}</h2>
            <div className="flex flex-col gap-6">
              {sectionEntries.map((entry) => (
                <CVEntry
                  key={entry.id}
                  title={entry.title}
                  employer={entry.employer}
                  date={entry.date}
                >
                  {entry.description && (
                    <p className="whitespace-pre-line">{entry.description}</p>
                  )}
                </CVEntry>
              ))}
            </div>
          </section>
        )
      })}
    </>
  )
}
