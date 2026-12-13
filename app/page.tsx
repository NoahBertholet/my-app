import Link from 'next/link'

const sections = [
  {
    href: '/cv',
    title: 'CV',
    text: 'Mon parcours à l’ECAM et à l’École royale militaire.',
  },
  { href: '/blog', title: 'Blog', text: 'Mes articles.' },
  {
    href: '/portfolio',
    title: 'Portfolio',
    text: 'Les projets que j’ai réalisés.',
  },
]

export default function Page() {
  return (
    <>
      <h1 className="text-3xl font-bold">Bienvenue !</h1>
      <p className="mt-4">
        Je suis Noah Bertholet, élève ingénieur industriel en électronique et
        informatique. Ceci est mon site personnel.
      </p>
      <ul className="mt-8 grid gap-4 md:grid-cols-3">
        {sections.map((section) => (
          <li key={section.href}>
            <Link
              href={section.href}
              className="block h-full rounded border border-slate-200 p-4 hover:border-sky-500 dark:border-slate-700"
            >
              <h2 className="text-xl font-semibold">{section.title}</h2>
              <p className="mt-1 text-sm text-slate-500">{section.text}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
