import { Link } from 'react-router-dom'

export default function About({ intro, skills }) {
  return (
    <section id="about" className="py-16">
      <h2 className="text-3xl">About and skills</h2>
      <p className="mt-4 max-w-2xl text-soft">{intro}</p>
      <ul className="mt-6 flex flex-wrap gap-2">
        {skills.map((skill) => (
          <li key={skill} className="rounded-full bg-card px-4 py-1.5 font-semibold">{skill}</li>
        ))}
      </ul>
      <Link to="/about" className="mt-6 inline-block font-bold text-accent underline underline-offset-4">
        Read more about me
      </Link>
    </section>
  )
}
