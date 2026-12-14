import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

const shortcuts = [
  { label: 'Home', target: 'home' },
  { label: 'Projects', target: 'projects' },
  { label: 'About Me', path: '/about' },
  { label: 'Contact', target: 'contact' },
]

export default function Navbar({ dark, onToggle }) {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const { pathname } = useLocation()

  function go({ path, target }) {
    setOpen(false)
    if (path) return navigate(path)
    if (pathname !== '/') navigate('/')
    // wait for the home page to show before scrolling to the section
    setTimeout(() => document.getElementById(target)?.scrollIntoView(), 50)
  }

  return (
    <header className="sticky top-0 z-20 bg-card backdrop-blur">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <button onClick={() => go({ target: 'home' })} className="font-display text-lg">
          Mary Jessie
        </button>
        <div className="flex gap-2 sm:order-last">
          <button onClick={onToggle} className="rounded-full border border-accent px-3 py-1 text-sm font-semibold">
            {dark ? 'Light mode' : 'Dark mode'}
          </button>
          <button onClick={() => setOpen(!open)} aria-expanded={open} className="rounded-full border border-accent px-3 py-1 text-sm font-semibold sm:hidden">
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
        <ul className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-2 sm:flex sm:w-auto sm:flex-row`}>
          {shortcuts.map((item) => (
            <li key={item.label}>
              <button onClick={() => go(item)} className="w-full rounded-full px-4 py-1.5 text-left font-semibold transition hover:-translate-y-0.5 hover:bg-accent hover:text-on-accent">
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
