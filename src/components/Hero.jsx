import { Link } from 'react-router-dom'

export default function Hero({ name, role, tagline, photo }) {
  return (
    <section id="home" className="grid scroll-mt-32 items-center gap-10 py-16 md:grid-cols-[3fr_2fr] md:py-24">
      <div>
        <h1 className="text-4xl leading-tight sm:text-6xl">{name}</h1>
        <p className="mt-3 text-xl font-bold text-accent">{role}</p>
        <p className="mt-4 max-w-md text-lg text-soft">{tagline}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="rounded-full bg-accent px-6 py-3 font-bold text-on-accent transition hover:-translate-y-1" href="#/" onClick={(e) => { e.preventDefault(); document.getElementById('projects').scrollIntoView() }}>
            See my projects
          </a>
          <Link className="rounded-full border-2 border-accent px-6 py-3 font-bold transition hover:-translate-y-1" to="/about">
            About me
          </Link>
        </div>
      </div>
      <img src={photo} alt={`Photo of ${name}`} className="mx-auto aspect-[4/5] w-full max-w-xs rounded-t-full rounded-b-3xl object-cover shadow-xl" />
    </section>
  )
}
