import { useMemo, useState } from 'react'
import ProjectCard from './ProjectCard'
import Modal from './Modal'

export default function Projects({ items }) {
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)

  const categories = ['All', ...new Set(items.map((p) => p.category))]

  const shown = useMemo(() => {
    const word = search.trim().toLowerCase()
    return items.filter(
      (p) =>
        (category === 'All' || p.category === category) &&
        `${p.title} ${p.tags.join(' ')}`.toLowerCase().includes(word),
    )
  }, [items, category, search])

  return (
    <section id="projects" className="scroll-mt-32 py-16">
      <h2 className="text-3xl">Projects</h2>
      <div className="mt-5 flex flex-wrap items-center gap-2">
        {categories.map((c) => (
          <button key={c} onClick={() => setCategory(c)} aria-pressed={c === category}
            className={`rounded-full px-4 py-1.5 font-semibold transition ${c === category ? 'bg-accent text-on-accent' : 'bg-card'}`}>
            {c}
          </button>
        ))}
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search projects" aria-label="Search projects"
          className="w-full rounded-full bg-card px-4 py-1.5 sm:ml-auto sm:w-56" />
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((project) => (
          <ProjectCard key={project.id} {...project} onOpen={() => setSelected(project)} />
        ))}
      </div>
      {shown.length === 0 && <p className="mt-6 text-soft">No projects match. Try another word or choose All.</p>}
      {selected && <Modal {...selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
