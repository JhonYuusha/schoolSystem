import { useState } from "react"
import { useAuth } from "./AuthProvider"
import { motion, AnimatePresence } from "framer-motion"

export default function ProfessorForm() {
  const { db, setDb } = useAuth()
  const [novoAlunoNome, setNovoAlunoNome] = useState("")
  const [novoAlunoCPF, setNovoAlunoCPF] = useState("")
  const [mensagem, setMensagem] = useState("")

  const adicionarAluno = () => {
    if (!novoAlunoNome || !novoAlunoCPF) {
      setMensagem("Preencha todos os campos")
      return
    }

    if (db.usuarios.find((u) => u.cpf === novoAlunoCPF)) {
      setMensagem("CPF já cadastrado")
      return
    }

    const novoAluno = {
      cpf: novoAlunoCPF,
      nome: novoAlunoNome,
      role: "aluno",
      senha: novoAlunoCPF,
      ra: novoAlunoCPF,
      telefone: "",
      email: "",
    }

    setDb({ ...db, usuarios: [...db.usuarios, novoAluno] })
    setMensagem(`Aluno ${novoAlunoNome} cadastrado com sucesso!`)
    setNovoAlunoNome("")
    setNovoAlunoCPF("")
    setTimeout(() => setMensagem(""), 3000)
  }

  return (
    <motion.div
      className="card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
    >
      <h2 className="text-xl font-semibold mb-4 text-blue-600">Cadastrar Aluno</h2>
      <input
        type="text"
        placeholder="Nome"
        value={novoAlunoNome}
        onChange={(e) => setNovoAlunoNome(e.target.value)}
      />
      <input
        type="text"
        placeholder="CPF (somente números)"
        value={novoAlunoCPF}
        onChange={(e) => setNovoAlunoCPF(e.target.value.replace(/\D/, ""))}
      />
      <button onClick={adicionarAluno}>Cadastrar</button>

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