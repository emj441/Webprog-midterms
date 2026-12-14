const picture = `${import.meta.env.BASE_URL}images/background.png`

export default function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <img src={picture} alt="" className="bg-photo h-full w-full object-cover" />
      {/* a see-through layer so the text stays readable */}
      <div className="bg-shade absolute inset-0 bg-bg" />
    </div>
  )
}