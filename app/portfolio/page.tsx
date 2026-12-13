import Link from 'next/link'
import Button from '@/components/Button'
import { deleteProject, getProjects } from '@/lib/portfolio'
import { getCurrentUser } from '@/lib/session'

export default async function PortfolioPage() {
  const projects = await getProjects()
  const user = await getCurrentUser()

  return (
    <>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h1 className="text-3xl font-bold">Portfolio</h1>
        {user && (
          <Link
            href="/portfolio/new"
            className="self-start rounded bg-slate-800 px-4 py-2 font-medium text-white hover:bg-slate-700 dark:bg-sky-600 dark:hover:bg-sky-500"
          >
            Ajouter un projet
          </Link>
        )}
      </div>

      {projects.length === 0 ? (
        <p className="mt-8 text-slate-500">Aucun projet pour l’instant.</p>
      ) : (
        <ul className="mt-8 grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <li
              key={project.id}
              className="flex flex-col rounded border border-slate-200 p-4 dark:border-slate-700"
            >
              <h2 className="text-xl font-semibold">{project.title}</h2>
              <p className="mt-2 flex-1 whitespace-pre-line">
                {project.description}
              </p>
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 text-sky-600 hover:underline"
                >
                  Voir le projet
                </a>
              )}
              {user && (
                <form
                  action={deleteProject.bind(null, project.id)}
                  className="mt-3"
                >
                  <Button variant="danger">Supprimer</Button>
                </form>
              )}
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
