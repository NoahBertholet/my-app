import { createHmac, timingSafeEqual } from 'node:crypto'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

// Fonctions utilitaires côté serveur (pas des Server Actions).
// Le cookie de session a la forme : login.signature
// signature = HMAC-SHA256(SECRET, login). Sans le secret, impossible de
// fabriquer une signature valide pour un autre login.

export const SESSION_COOKIE = 'session'

function getSecret() {
  const secret = process.env.SECRET
  if (!secret) {
    throw new Error('La variable d’environnement SECRET n’est pas définie.')
  }
  return secret
}

export function sign(login: string) {
  return createHmac('sha256', getSecret()).update(login).digest('hex')
}

export async function getCurrentUser() {
  const cookieStore = await cookies()
  const session = cookieStore.get(SESSION_COOKIE)?.value
  if (!session) return null

  // Le login ne contient pas de point final ; la signature est après le dernier point
  const separator = session.lastIndexOf('.')
  if (separator === -1) return null
  const login = session.slice(0, separator)
  const signature = Buffer.from(session.slice(separator + 1))
  const expected = Buffer.from(sign(login))

  // Comparaison à temps constant (évite les attaques par mesure du temps)
  const correct =
    signature.length === expected.length && timingSafeEqual(signature, expected)
  return correct ? login : null
}

// À appeler au début de chaque Server Action réservée aux utilisateurs connectés :
// une action est un point d'entrée public, cacher le bouton ne suffit pas.
export async function requireUser() {
  const user = await getCurrentUser()
  if (!user) redirect('/login')
  return user
}
