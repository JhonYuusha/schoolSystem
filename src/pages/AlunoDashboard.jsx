import { useState } from "react"
import { motion } from "framer-motion"
import { useAuth } from "../components/AuthProvider"

export default function AlunoDashboard() {
  const { user, logout, db, setDb, alterarSenha } = useAuth()
  const [telefone, setTelefone] = useState(user.telefone || "")
  const [email, setEmail] = useState(user.email || "")
  const [novaSenha, setNovaSenha] = useState("")
  const [mensagem, setMensagem] = useState("")

  const salvarContato = () => {
    const updatedUsuarios = db.usuarios.map((u) =>
      u.cpf === user.cpf ? { ...u, telefone, email } : u
    )
    setDb({ ...db, usuarios: updatedUsuarios })
    setMensagem("Dados atualizados com sucesso!")
    setTimeout(() => setMensagem(""), 3000)
  }

  const salvarSenha = () => {
    if (!novaSenha) {
      setMensagem("Digite uma nova senha!")
      return
    }
    alterarSenha(user.cpf, novaSenha)
    setNovaSenha("")
    setMensagem("Senha alterada com sucesso!")
    setTimeout(() => setMensagem(""), 3000)
  }

  // ----- FILTRANDO AULAS -----
  const gruposDoAluno = db.grupos?.filter(g => g.alunos.includes(user.cpf)).map(g => g.id) || []

  const aulasDoAluno = db.aulas?.filter(a =>
    a.alunos?.includes(user.cpf) || (a.grupoId && gruposDoAluno.includes(a.grupoId))
  ) || []

  // ----- TAREFAS -----
  const tarefasDoAluno = db.tarefas?.filter(t =>
    (t.alunoCpf === user.cpf || (t.grupoId && gruposDoAluno.includes(t.grupoId))) &&
    t.status !== "Concluída"
  ) || []

  const tarefasConcluidas = db.tarefas
    .filter(t =>
      (t.alunoCpf === user.cpf || (t.grupoId && gruposDoAluno.includes(t.grupoId))) &&
      t.status === "Concluída"
    )
    .map(t => {
      let stats = ""
      if (t.nota > 5) stats = `Aprovado, muito bem ${user.nome}`
      else if (t.nota === 5) stats = "Recuperação, é necessário aprimorar suas habilidades"
      else stats = "Reprovado, terá de se esforçar mais para passar."
      return { ...t, stats }
    })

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

      {/* Aulas */}
      <motion.section className="bg-white shadow p-4 rounded" whileHover={{ scale: 1.02 }}>
        <h2 className="text-xl font-semibold mb-2">Suas Aulas</h2>
        <ul className="list-disc ml-6">
          {aulasDoAluno.length > 0 ? (
            aulasDoAluno.map((a) => <li key={a.id}>{a.titulo}</li>)
          ) : (
            <li>Nenhuma aula atribuída</li>
          )}
        </ul>
      </motion.section>

      {/* Tarefas Pendentes */}
      <motion.section className="bg-white shadow p-4 rounded" whileHover={{ scale: 1.02 }}>
        <h2 className="text-xl font-semibold mb-2">Tarefas Pendentes</h2>
        <ul className="list-disc ml-6">
          {tarefasDoAluno.length > 0 ? (
            tarefasDoAluno.map((t) => (
              <li key={t.id}>
                {t.titulo} - Status: <b>{t.status}</b> - Aprovação: <b>{t.aprovacaoProfessor || "N/A"}</b>
              </li>
            ))
          ) : (
            <li>Nenhuma tarefa pendente</li>
          )}
        </ul>
      </motion.section>

      {/* Tarefas Concluídas */}
      <motion.section className="bg-white shadow p-4 rounded" whileHover={{ scale: 1.02 }}>
        <h2 className="text-xl font-semibold mb-2">Tarefas Concluídas</h2>
        <ul className="list-disc ml-6">
          {tarefasConcluidas.length > 0 ? (
            tarefasConcluidas.map((t, idx) => (
              <li key={idx}>
                {t.titulo} - Nota: {t.nota} - Stats: {t.stats}
              </li>
            ))
          ) : (
            <li>Nenhuma tarefa concluída</li>
          )}
        </ul>
      </motion.section>

      {/* Contato */}
      <motion.section className="bg-white shadow p-4 rounded" whileHover={{ scale: 1.02 }}>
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
      </motion.section>

      {/* Alterar Senha */}
      <motion.section className="bg-white shadow p-4 rounded" whileHover={{ scale: 1.02 }}>
        <h2 className="text-xl font-semibold mb-2">Alterar Senha</h2>
        <input
          type="password"
          placeholder="Nova Senha"
          value={novaSenha}
          onChange={(e) => setNovaSenha(e.target.value)}
          className="border p-2 mb-2 rounded w-full"
        />
        <button
          onClick={salvarSenha}
          className="bg-green-600 hover:bg-green-700 transition-colors text-white px-3 py-1 rounded"
        >
          Alterar Senha
        </button>
      </motion.section>

      {mensagem && <p className="text-green-600">{mensagem}</p>}
    </motion.div>
  )
}