import Link from 'next/link'
import Button from '@/components/Button'
import Field from '@/components/Field'
import { login } from '@/lib/auth'

type LoginPageProps = {
  searchParams: Promise<{ error?: string }>
}

export default async function LoginPage(props: LoginPageProps) {
  const { error } = await props.searchParams

  return (
    <div className="mx-auto max-w-sm">
      <h1 className="text-3xl font-bold">Connexion</h1>
      {error && (
        <p className="mt-4 rounded bg-red-100 p-3 text-red-800 dark:bg-red-950 dark:text-red-200">
          Identifiant ou mot de passe incorrect.
        </p>
      )}
      <form action={login} className="mt-6 flex flex-col gap-4">
        <Field
          label="Identifiant"
          name="login"
          autoComplete="username"
          required
        />
        <Field
          label="Mot de passe"
          name="password"
          type="password"
          autoComplete="current-password"
          required
        />
        <Button>Se connecter</Button>
      </form>
      <p className="mt-6 text-sm">
        Pas encore de compte ?{' '}
        <Link href="/register" className="text-sky-600 hover:underline">
          Créer un compte
        </Link>
      </p>
    </div>
  )
}
