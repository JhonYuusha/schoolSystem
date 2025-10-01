import { useState } from "react"
import { useAuth } from "./AuthProvider"
import { motion, AnimatePresence } from "framer-motion"

export default function AlunoForm() {
  const { user, db, setDb } = useAuth()
  const [telefone, setTelefone] = useState(user.telefone || "")
  const [email, setEmail] = useState(user.email || "")
  const [mensagem, setMensagem] = useState("")

  const salvarContato = () => {
    const updatedUsuarios = db.usuarios.map((u) =>
      u.cpf === user.cpf ? { ...u, telefone, email } : u
    )
    setDb({ ...db, usuarios: updatedUsuarios })
    setMensagem("Dados atualizados com sucesso!")
    setTimeout(() => setMensagem(""), 3000)
  }

  return (
    <motion.div 
      className="card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
    >
      <h2 className="text-xl font-semibold mb-4 text-blue-600">Alterar Contato</h2>
      <input
        type="text"
        placeholder="Telefone"
        value={telefone}
        onChange={(e) => setTelefone(e.target.value)}
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button onClick={salvarContato}>Salvar</button>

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
}