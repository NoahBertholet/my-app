import Button from '@/components/Button'
import Field from '@/components/Field'
import LoginRequired from '@/components/LoginRequired'
import TextArea from '@/components/TextArea'
import { createProject } from '@/lib/portfolio'
import { getCurrentUser } from '@/lib/session'

export default async function NewProjectPage() {
  if (!(await getCurrentUser())) return <LoginRequired />

  return (
    <>
      <h1 className="text-3xl font-bold">Nouveau projet</h1>
      <form action={createProject} className="mt-6 flex flex-col gap-4">
        <Field label="Titre" name="title" required />
        <TextArea label="Description" name="description" required />
        <Field
          label="Lien (facultatif)"
          name="url"
          type="url"
          placeholder="https://github.com/..."
        />
        <Button className="self-start">Ajouter</Button>
      </form>
    </>
  )
}
