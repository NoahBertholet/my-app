import Link from 'next/link'
import Button from '@/components/Button'
import Field from '@/components/Field'
import LoginRequired from '@/components/LoginRequired'
import Select from '@/components/Select'
import TextArea from '@/components/TextArea'
import {
  addCvEntry,
  deleteCvEntry,
  editCvEntry,
  getCvEntries,
  importDefaultCv,
} from '@/lib/cv'
import { getCurrentUser } from '@/lib/session'

const SECTION_ORDER = ['formation', 'experience']

type Entry = Awaited<ReturnType<typeof getCvEntries>>[number]

// Champs communs au formulaire d'ajout et aux formulaires de modification
function EntryFields({ entry }: { entry?: Entry }) {
  return (
    <>
      <div className="grid gap-4 md:grid-cols-2">
        <Select
          label="Section"
          name="section"
          defaultValue={entry?.section ?? 'formation'}
        >
          <option value="formation">Formation</option>
          <option value="experience">Expérience</option>
        </Select>
        <Field
          label="Ordre"
          name="position"
          type="number"
          defaultValue={entry?.position ?? 0}
        />
        <Field
          label="Titre"
          name="title"
          defaultValue={entry?.title}
          required
        />
        <Field
          label="Organisme"
          name="employer"
          defaultValue={entry?.employer}
          required
        />
        <Field label="Dates" name="date" defaultValue={entry?.date} required />
      </div>
      <TextArea
        label="Description (une ligne par point)"
        name="description"
        defaultValue={entry?.description}
        textareaClassName="min-h-24"
      />
    </>
  )
}

export default async function EditCVPage() {
  if (!(await getCurrentUser())) return <LoginRequired />
  // Formation d'abord, puis expérience (comme sur la page CV)
  const entries = (await getCvEntries()).sort(
    (a, b) =>
      SECTION_ORDER.indexOf(a.section) - SECTION_ORDER.indexOf(b.section),
  )

  return (
    <>
      <Link href="/cv" className="text-sm text-sky-600 hover:underline">
        Retour au CV
      </Link>
      <h1 className="mt-4 text-3xl font-bold">Modifier le CV</h1>

      {entries.length === 0 && (
        <form action={importDefaultCv} className="mt-6">
          <Button>Importer mon CV de départ</Button>
        </form>
      )}

      <div className="mt-8 flex flex-col gap-6">
        {entries.map((entry) => (
          <form
            key={entry.id}
            action={editCvEntry}
            className="flex flex-col gap-4 rounded border border-slate-200 p-4 dark:border-slate-700"
          >
            <input type="hidden" name="id" value={entry.id} />
            <EntryFields entry={entry} />
            <div className="flex gap-3">
              <Button>Enregistrer</Button>
              {/* formAction : ce bouton envoie le formulaire à une autre action */}
              <Button
                variant="danger"
                formAction={deleteCvEntry.bind(null, entry.id)}
                formNoValidate
              >
                Supprimer
              </Button>
            </div>
          </form>
        ))}
      </div>

      <h2 className="mt-12 text-2xl font-semibold">Ajouter une entrée</h2>
      <form action={addCvEntry} className="mt-4 flex flex-col gap-4">
        <EntryFields />
        <Button className="self-start">Ajouter</Button>
      </form>
    </>
  )
}
