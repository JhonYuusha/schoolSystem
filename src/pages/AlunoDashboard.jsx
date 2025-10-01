import { useState } from "react"
import { motion } from "framer-motion"
import { useAuth } from "../components/AuthProvider"

export default function AlunoDashboard() {
  const { user, logout, db, setDb } = useAuth()
  const [telefone, setTelefone] = useState(user.telefone || "")
  const [email, setEmail] = useState(user.email || "")
  const [mensagem, setMensagem] = useState("")

  const salvarContato = () => {
    const updatedUsuarios = db.usuarios.map((u) =>
      u.cpf === user.cpf ? { ...u, telefone, email } : u
    )
    setDb({ ...db, usuarios: updatedUsuarios })
    setMensagem("Dados atualizados com sucesso!")
  }

  const aulasDoAluno = db.aulas.filter((a) => a.alunos?.includes(user.cpf))
  const tarefasDoAluno = db.tarefas.filter((t) => t.alunoCpf === user.cpf)
  const notasDoAluno = db.tarefas
    .filter((t) => t.alunoCpf === user.cpf && t.status === "Concluída")
    .map((t) => ({ titulo: t.titulo, nota: t.nota || "N/A" }))

  return (
    <motion.div
      className="p-6 space-y-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.h1
        className="text-3xl font-bold mb-4"
        initial={{ x: -100 }}
        animate={{ x: 0 }}
        transition={{ type: "spring", stiffness: 100 }}
      >
        Bem-vindo, {user.nome}
      </motion.h1>

      <button
        onClick={logout}
        className="bg-red-500 hover:bg-red-600 transition-colors text-white px-4 py-2 rounded"
      >
        Sair
      </button>

      <motion.section
        className="bg-white shadow p-4 rounded"
        whileHover={{ scale: 1.02 }}
      >
        <h2 className="text-xl font-semibold mb-2">Suas Aulas</h2>
        <ul className="list-disc ml-6">
          {aulasDoAluno.length > 0 ? (
            aulasDoAluno.map((a) => <li key={a.id}>{a.nome}</li>)
          ) : (
            <li>Nenhuma aula atribuída</li>
          )}
        </ul>
      </motion.section>

      <motion.section
        className="bg-white shadow p-4 rounded"
        whileHover={{ scale: 1.02 }}
      >
        <h2 className="text-xl font-semibold mb-2">Tarefas</h2>
        <ul className="list-disc ml-6">
          {tarefasDoAluno.length > 0 ? (
            tarefasDoAluno.map((t) => (
              <li key={t.id}>
                {t.titulo} - Status: <b>{t.status}</b> - Aprovação:{" "}
                <b>{t.aprovacaoProfessor}</b>
              </li>
            ))
          ) : (
            <li>Nenhuma tarefa cadastrada</li>
          )}
        </ul>
      </motion.section>

      <motion.section
        className="bg-white shadow p-4 rounded"
        whileHover={{ scale: 1.02 }}
      >
        <h2 className="text-xl font-semibold mb-2">Histórico de Notas</h2>
        <ul className="list-disc ml-6">
          {notasDoAluno.length > 0 ? (
            notasDoAluno.map((n, idx) => (
              <li key={idx}>
                {n.titulo} - Nota: {n.nota}
              </li>
            ))
          ) : (
            <li>Nenhuma nota disponível</li>
          )}
        </ul>
      </motion.section>

      <motion.section
        className="bg-white shadow p-4 rounded"
        whileHover={{ scale: 1.02 }}
      >
        <h2 className="text-xl font-semibold mb-2">Alterar Contato</h2>
        <input
          type="text"
          placeholder="Telefone"
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)}
          className="border p-2 mb-2 rounded w-full"
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-2 mb-2 rounded w-full"
        />
        <button
          onClick={salvarContato}
          className="bg-blue-600 hover:bg-blue-700 transition-colors text-white px-3 py-1 rounded"
        >
          Salvar
        </button>
        {mensagem && <p className="text-green-500 mt-2">{mensagem}</p>}
      </motion.section>
    </motion.div>
  )
};