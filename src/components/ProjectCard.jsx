export default function ProjectCard({ title, image, summary, tags, onOpen }) {
  return (
    <article className="pop group flex flex-col overflow-hidden rounded-2xl bg-card shadow-lg transition duration-300 hover:-translate-y-2">
      <div className="overflow-hidden">
        <img src={image} alt={title} className="aspect-video w-full object-cover transition duration-500 group-hover:scale-110" />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="text-xl">{title}</h3>
        <p className="text-soft">{summary}</p>
        <ul className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li key={tag} className="rounded-full border border-accent px-3 py-0.5 text-sm">{tag}</li>
          ))}
        </ul>
        <button onClick={onOpen} className="mt-auto self-start font-bold text-accent underline underline-offset-4">
          View details
        </button>
      </div>
    </article>
  )
}
