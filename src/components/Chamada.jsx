import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useAuth } from "./AuthProvider"

export default function Chamada() {
  const { db, setDb } = useAuth()
  const [presencas, setPresencas] = useState({})
  const [mensagem, setMensagem] = useState("")

  const hoje = new Date().toLocaleDateString()

  // Inicializa presenças já registradas no dia
  useEffect(() => {
    const chamadasHoje = db.chamadas?.filter(c => c.data === hoje) || []
    const estadoInicial = {}
    chamadasHoje.forEach(c => {
      estadoInicial[c.cpf] = c.status
    })
    setPresencas(estadoInicial)
  }, [db.chamadas])

  const togglePresenca = (cpf) => {
    setPresencas(prev => {
      // alterna entre "Presente" e "Ausente"
      if (prev[cpf] === "Presente") return { ...prev, [cpf]: "Ausente" }
      return { ...prev, [cpf]: "Presente" }
    })
  }

  const salvarChamada = () => {
    // Remove registros antigos do mesmo dia para evitar duplicidade
    const chamadasFiltradas = db.chamadas.filter(c => c.data !== hoje)

    // Cria registros atualizados
    const registros = Object.entries(presencas).map(([cpf, status]) => {
      const aluno = db.usuarios.find(u => u.cpf === cpf)
      return {
        aluno: aluno?.nome || cpf,
        cpf,
        status,
        data: hoje,
      }
    })

    setDb({
      ...db,
      chamadas: [...chamadasFiltradas, ...registros],
    })

    setMensagem("Chamada salva com sucesso!")
    setTimeout(() => setMensagem(""), 3000)
  }

  return (
    <motion.div
      className="p-4 border rounded bg-white shadow relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <h2 className="titulo mb-2">Chamada</h2>

      <div className="max-h-48 overflow-y-auto space-y-2">
        {db.usuarios.filter(u => u.role === "aluno").map(aluno => (
          <motion.label
            key={aluno.cpf}
            className="flex items-center space-x-2 p-2 border-b"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <input
              type="checkbox"
              checked={presencas[aluno.cpf] === "Presente"}
              onChange={() => togglePresenca(aluno.cpf)}
              className="form-checkbox h-4 w-4 text-green-600"
            />
            <span>{aluno.nome} ({aluno.ra})</span>
          </motion.label>
        ))}
      </div>

      <motion.button
        onClick={salvarChamada}
        className="btn verde mt-3"
        whileTap={{ scale: 0.95 }}
        whileHover={{ scale: 1.05 }}
      >
        Salvar Chamada
      </motion.button>

      <AnimatePresence>
        {mensagem && (
          <motion.p
            className="text-green-600 font-semibold mt-2"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            {mensagem}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  )
}