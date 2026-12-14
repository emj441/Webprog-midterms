import { useEffect, useState } from 'react'

export default function GitHubRepos({ username }) {
  const [repos, setRepos] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`https://api.github.com/users/emj441/repos`)
        if (!res.ok) throw new Error('Request failed')
        setRepos(await res.json())
        setStatus('done')
      } catch {
        setStatus('error')
      }
    }
    load()
  }, [username])

  return (
    <section className="py-16">
      <h2 className="text-3xl">Latest on GitHub</h2>
      {status === 'loading' && <p className="mt-4 text-soft">Loading repositories...</p>}
      {status === 'error' && <p className="mt-4 text-soft">Repositories could not load. Please try again later.</p>}
      {status === 'done' && repos.length === 0 && <p className="mt-4 text-soft">No public repositories yet.</p>}
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {repos.map((repo) => (
          <li key={repo.id}>
            <a href={repo.html_url} target="_blank" rel="noreferrer" className="block h-full rounded-xl bg-card p-4 transition hover:-translate-y-1">
              <span className="font-bold break-words">{repo.name}</span>
              <span className="block text-sm text-soft">{repo.description || repo.language || 'No description'}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
