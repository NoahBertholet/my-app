import Link from 'next/link'
import { logout } from '@/lib/auth'
import { getCurrentUser } from '@/lib/session'

// Lit le cookie de session : doit être affiché dans un <Suspense>
export default async function UserMenu() {
  const user = await getCurrentUser()

  if (!user) {
    return (
      <Link href="/login" className="hover:text-sky-300">
        Connexion
      </Link>
    )
  }

  return (
    <form action={logout} className="flex items-center gap-3">
      <span className="text-slate-300">{user}</span>
      <button className="hover:text-sky-300">Déconnexion</button>
    </form>
  )
}
