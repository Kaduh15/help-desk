import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mt-20">Help Desk</h1>
      <p className="mt-4 text-lg text-gray-600">
        Bem-vindo ao Help Desk! Seu portal de suporte confiável.
      </p>
    </div>
  )
}
