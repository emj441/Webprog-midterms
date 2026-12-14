import { useEffect, useRef } from 'react'

export default function Modal({ title, image, details, link, onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    // the built-in dialog handles focus and the Esc key for us
    if (!ref.current.open) ref.current.showModal()
  }, [])

  return (
    <dialog ref={ref} onClose={onClose} className="pop m-auto w-[min(92vw,34rem)] rounded-2xl bg-bg p-0 text-ink backdrop:bg-black/60">
      <img src={image} alt="" className="aspect-video w-full object-cover" />
      <div className="p-6">
        <h3 className="text-2xl">{title}</h3>
        <p className="mt-3 text-soft">{details}</p>
        <div className="mt-6 flex items-center justify-between">
          {link ? <a href={link} target="_blank" rel="noreferrer" className="font-bold text-accent underline">Open project</a> : <span />}
          <button onClick={() => ref.current.close()} className="rounded-full bg-accent px-5 py-2 font-bold text-on-accent">Close</button>
        </div>
      </div>
    </dialog>
  )
}
