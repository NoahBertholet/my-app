import Link from 'next/link'

// Message affiché à la place d'une page protégée
export default function LoginRequired() {
  return (
    <div className="rounded border border-slate-300 p-6 dark:border-slate-600">
      <p>Tu dois être connecté pour accéder à cette page.</p>
      <Link
        href="/login"
        className="mt-4 inline-block text-sky-600 hover:underline"
      >
        Se connecter
      </Link>
    </div>
  )
}
