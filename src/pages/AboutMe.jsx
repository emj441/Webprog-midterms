import { profile, facts, background, skillGroups } from '../data/profile'

export default function AboutMe() {
  return (
    <div className="py-12">
      <div className="grid items-center gap-8 md:grid-cols-[14rem_1fr]">
        <img src={profile.photo} alt={`Photo of ${profile.name}`} className="mx-auto aspect-square w-56 rounded-full object-cover shadow-xl" />
        <div>
          <h1 className="text-4xl sm:text-5xl">About me</h1>
          <p className="mt-4 max-w-2xl text-lg text-soft">{profile.bio}</p>
        </div>
      </div>

      <dl className="mt-10 grid gap-4 rounded-2xl bg-card p-6 sm:grid-cols-2">
        {facts.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-sm text-soft">{label}</dt>
            <dd className="font-bold break-words">{value}</dd>
          </div>
        ))}
      </dl>

      <h2 className="mt-12 text-3xl">Skills</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        {skillGroups.map(({ title, items }) => (
          <div key={title} className="rounded-2xl bg-card p-5">
            <h3 className="text-lg">{title}</h3>
            <ul className="mt-2 text-soft">
              {items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>

      {background.map(({ heading, entries }) => (
        <section key={heading} className="mt-12">
          <h2 className="text-3xl">{heading}</h2>
          <ul className="mt-4 grid gap-4">
            {entries.map(({ title, detail }) => (
              <li key={title} className="rounded-2xl bg-card p-5">
                <h3 className="text-lg">{title}</h3>
                <p className="text-soft">{detail}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
