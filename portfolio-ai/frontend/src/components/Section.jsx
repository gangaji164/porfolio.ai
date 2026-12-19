export default function Section({ id, title, children }) {
  return (
    <section id={id} className="mx-auto max-w-5xl scroll-mt-20 px-5 py-16">
      <h2 className="mb-8 text-3xl font-bold text-teal">{title}</h2>{children}
    </section>
  )
}
export const openChat = (question) => window.dispatchEvent(new CustomEvent('open-chat', { detail: question }))
