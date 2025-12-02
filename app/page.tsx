"use client"

import { useEffect, useState } from "react"

export default function Home() {
  const [message, setMessage] = useState<string>("")
  const [statusChecks, setStatusChecks] = useState<any[]>([])
  const [clientName, setClientName] = useState<string>("")
  const [loading, setLoading] = useState<boolean>(false)

  // Buscar mensagem do Hello World
  useEffect(() => {
    fetch("/api")
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch((err) => console.error("Erro ao buscar /api:", err))
  }, [])

  // Buscar status checks
  const fetchStatusChecks = async () => {
    try {
      const res = await fetch("/api/status")
      const data = await res.json()
      setStatusChecks(data)
    } catch (err) {
      console.error("Erro ao buscar status checks:", err)
    }
  }

  // Criar novo status check
  const createStatusCheck = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!clientName.trim()) return

    setLoading(true)
    try {
      const res = await fetch("/api/status", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ clientName }),
      })

      if (res.ok) {
        setClientName("")
        await fetchStatusChecks()
      }
    } catch (err) {
      console.error("Erro ao criar status check:", err)
    } finally {
      setLoading(false)
    }
  }

  // Carregar status checks na montagem
  useEffect(() => {
    fetchStatusChecks()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <header className="text-center mb-16">
          <a
            href="https://emergent.sh"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mb-6 transition-transform hover:scale-105"
          >
            <img
              src="https://avatars.githubusercontent.com/in/1201222?s=120&u=2686cf91179bbafbc7a71bfbc43004cf9ae1acea&v=4"
              alt="Emergent"
              className="w-32 h-32 rounded-full shadow-2xl border-4 border-blue-500"
            />
          </a>
          <h1 className="text-5xl font-bold text-white mb-4">
            Aurabela Delivery
          </h1>
          <p className="text-xl text-gray-300 mb-2">
            Migrado para Next.js 15 🚀
          </p>
          {message && (
            <p className="text-lg text-blue-400 font-mono">
              API: {message}
            </p>
          )}
        </header>

        {/* Formulário de Status Check */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="bg-gray-800 rounded-2xl shadow-2xl p-8 border border-gray-700">
            <h2 className="text-2xl font-bold text-white mb-6">
              Criar Status Check
            </h2>
            <form onSubmit={createStatusCheck} className="space-y-4">
              <div>
                <label
                  htmlFor="clientName"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Nome do Cliente
                </label>
                <input
                  id="clientName"
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-900 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  placeholder="Digite o nome do cliente"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white font-semibold rounded-lg shadow-lg transition-all transform hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed"
              >
                {loading ? "Criando..." : "Criar Status Check"}
              </button>
            </form>
          </div>
        </div>

        {/* Lista de Status Checks */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-800 rounded-2xl shadow-2xl p-8 border border-gray-700">
            <h2 className="text-2xl font-bold text-white mb-6">
              Status Checks ({statusChecks.length})
            </h2>
            {statusChecks.length === 0 ? (
              <p className="text-gray-400 text-center py-8">
                Nenhum status check encontrado. Crie o primeiro!
              </p>
            ) : (
              <div className="space-y-4">
                {statusChecks.map((check) => (
                  <div
                    key={check.id}
                    className="bg-gray-900 rounded-lg p-6 border border-gray-700 hover:border-blue-500 transition"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-lg font-semibold text-white mb-2">
                          {check.clientName}
                        </h3>
                        <p className="text-sm text-gray-400">
                          ID: <span className="font-mono">{check.id}</span>
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-400">
                          {new Date(check.timestamp).toLocaleString("pt-BR")}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center mt-16">
          <p className="text-gray-400">
            Powered by{" "}
            <a
              href="https://nextjs.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 transition"
            >
              Next.js 15
            </a>
            {" "}×{" "}
            <a
              href="https://www.prisma.io"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 transition"
            >
              Prisma
            </a>
            {" "}×{" "}
            <a
              href="https://tailwindcss.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 transition"
            >
              Tailwind CSS
            </a>
          </p>
        </footer>
      </div>
    </div>
  )
}
