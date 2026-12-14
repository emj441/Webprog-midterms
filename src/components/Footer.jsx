import { profile } from '../data/profile'

export default function Footer() {
  return (
    <footer className="mx-auto max-w-5xl px-4 py-10">
      <ul className="flex flex-wrap gap-5 font-bold">
        {profile.links.map(({ label, url }) => (
          <li key={label}>
            <a href={url} target="_blank" rel="noreferrer" className="underline underline-offset-4">{label}</a>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-soft">© {new Date().getFullYear()} {profile.name}</p>
    </footer>
  )
}
