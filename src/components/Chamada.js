import { useState } from "react"
import { useAuth } from "./AuthProvider"
import { motion, AnimatePresence } from "framer-motion"

export default function Chamada() {
  const { db, setDb } = useAuth()
  const [presenca, setPresenca] = useState({})
  const [mensagem, setMensagem] = useState("")

  const alunos = db.usuarios.filter((u) => u.role === "aluno")

  const togglePresenca = (cpf) => {
    setPresenca((prev) => ({ ...prev, [cpf]: !prev[cpf] }))
  }

  const salvarChamada = () => {
    const novaChamada = alunos.map((a) => ({
      cpf: a.cpf,
      nome: a.nome,
      presente: presenca[a.cpf] || false,
      data: new Date().toISOString(),
    }))
    setDb({ ...db, chamadas: [...db.chamadas, ...novaChamada] })
    setMensagem("Chamada registrada!")
    setTimeout(() => setMensagem(""), 3000)
  }

  return (
    <motion.div 
      className="card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.01 }}
    >
      <h2 className="text-xl font-semibold mb-4 text-blue-600">Registrar Presença</h2>
      <ul className="list-disc ml-6 max-h-64 overflow-y-auto">
        {alunos.map((a) => (
          <li key={a.cpf} className="mb-1">
            <label className="cursor-pointer">
              <input
                type="checkbox"
                checked={presenca[a.cpf] || false}
                onChange={() => togglePresenca(a.cpf)}
                className="mr-2"
              />
              {a.nome} ({a.cpf})
            </label>
          </li>
        ))}
      </ul>
      <button onClick={salvarChamada} className="mt-4 bg-green-600 text-white px-4 py-2 rounded">
        Salvar Chamada
      </button>

      <AnimatePresence>
        {mensagem && (
          <motion.p
            className="text-green-500 mt-2"
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.3 }}
          >
            {mensagem}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  )
};