import Link from 'next/link'
import Button from '@/components/Button'
import Field from '@/components/Field'
import { register } from '@/lib/auth'

const errors: Record<string, string> = {
  invalid:
    'Identifiant de 3 à 32 caractères (lettres, chiffres, - et _) et mot de passe d’au moins 8 caractères.',
  taken: 'Cet identifiant est déjà utilisé.',
}

type RegisterPageProps = {
  searchParams: Promise<{ error?: string }>
}

export default async function RegisterPage(props: RegisterPageProps) {
  const { error } = await props.searchParams

  return (
    <div className="mx-auto max-w-sm">
      <h1 className="text-3xl font-bold">Créer un compte</h1>
      {error && errors[error] && (
        <p className="mt-4 rounded bg-red-100 p-3 text-red-800 dark:bg-red-950 dark:text-red-200">
          {errors[error]}
        </p>
      )}
      <form action={register} className="mt-6 flex flex-col gap-4">
        <Field
          label="Identifiant"
          name="login"
          autoComplete="username"
          pattern="[a-zA-Z0-9_\-]{3,32}"
          required
        />
        <Field
          label="Mot de passe (8 caractères minimum)"
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={8}
          required
        />
        <Button>Créer le compte</Button>
      </form>
      <p className="mt-6 text-sm">
        Déjà inscrit ?{' '}
        <Link href="/login" className="text-sky-600 hover:underline">
          Se connecter
        </Link>
      </p>
    </div>
  )
}
