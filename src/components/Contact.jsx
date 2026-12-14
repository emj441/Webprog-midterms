import { useState } from 'react'

const empty = { name: '', email: '', message: '' }

export default function Contact({ myEmail }) {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
    setSent(false)
  }

  function handleSubmit(e) {
    e.preventDefault()
    const found = {}
    if (!form.name.trim()) found.name = 'Enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) found.email = 'Enter a valid email, like name@example.com.'
    if (form.message.trim().length < 10) found.message = 'Write at least 10 characters.'
    setErrors(found)
    if (Object.keys(found).length) return

    // GitHub Pages has no server, so this opens the visitor's email app
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\nReply to: ${form.email}`)
    window.location.href = `mailto:${myEmail}?subject=${subject}&body=${body}`
    setSent(true)
  }

  const fields = [
    { id: 'name', label: 'Name' },
    { id: 'email', label: 'Email' },
    { id: 'message', label: 'Message', long: true },
  ]

  return (
    <section id="contact" className="scroll-mt-32 py-16">
      <h2 className="text-3xl">Contact me</h2>
      <form onSubmit={handleSubmit} noValidate className="mt-6 grid max-w-lg gap-4">
        {fields.map(({ id, label, long }) => {
          const Field = long ? 'textarea' : 'input'
          return (
            <label key={id} className="grid gap-1 font-semibold">
              {label}
              <Field name={id} value={form[id]} onChange={handleChange} rows={long ? 4 : undefined} className="rounded-xl bg-card px-4 py-2 font-normal" />
              {errors[id] && <span role="alert" className="text-sm text-accent">{errors[id]}</span>}
            </label>
          )
        })}
        <button className="justify-self-start rounded-full bg-accent px-6 py-3 font-bold text-on-accent transition hover:-translate-y-1">Send email</button>
        {sent && <p className="text-soft">Your email app should open. If it does not, write to {myEmail}.</p>}
      </form>
    </section>
  )
}
