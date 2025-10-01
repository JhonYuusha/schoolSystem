import { useState } from "react"
import { motion } from "framer-motion"
import { useAuth } from "../components/AuthProvider"

export default function ProfessorDashboard() {
  const { user, logout, db, setDb } = useAuth()

  const [novoAlunoNome, setNovoAlunoNome] = useState("")
  const [novoAlunoCPF, setNovoAlunoCPF] = useState("")
  const [mensagem, setMensagem] = useState("")

  const [novaTarefaTitulo, setNovaTarefaTitulo] = useState("")
  const [novaTarefaDesc, setNovaTarefaDesc] = useState("")
  const [alunoSelecionado, setAlunoSelecionado] = useState("")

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
  }

  const adicionarTarefa = () => {
    if (!novaTarefaTitulo || !alunoSelecionado) return
    const novaTarefa = {
      id: db.tarefas.length + 1,
      titulo: novaTarefaTitulo,
      descricao: novaTarefaDesc,
      alunoCpf: alunoSelecionado,
      status: "Pendente",
      aprovacaoProfessor: "Pendente",
    }
    setDb({ ...db, tarefas: [...db.tarefas, novaTarefa] })
    setNovaTarefaTitulo("")
    setNovaTarefaDesc("")
    setAlunoSelecionado("")
  }

  const aprovarTarefa = (id) => {
    const novas = db.tarefas.map((t) =>
      t.id === id ? { ...t, aprovacaoProfessor: "Aprovado", status: "Concluída" } : t
    )
    setDb({ ...db, tarefas: novas })
  }

  const reprovarTarefa = (id) => {
    const novas = db.tarefas.map((t) =>
      t.id === id ? { ...t, aprovacaoProfessor: "Não Aprovado" } : t
    )
    setDb({ ...db, tarefas: novas })
  }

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
        Área do Professor: {user.nome}
      </motion.h1>

      <button
        onClick={logout}
        className="bg-red-500 hover:bg-red-600 transition-colors text-white px-4 py-2 rounded"
      >
        Sair
      </button>

      {/* Cadastro de Aluno */}
      <motion.section
        className="bg-white shadow p-4 rounded"
        whileHover={{ scale: 1.02 }}
      >
        <h2 className="text-xl font-semibold mb-2">Cadastrar Aluno</h2>
        <input
          type="text"
          placeholder="Nome"
          value={novoAlunoNome}
          onChange={(e) => setNovoAlunoNome(e.target.value)}
          className="border p-2 mb-2 rounded w-full"
        />
        <input
          type="text"
          placeholder="CPF (somente números)"
          value={novoAlunoCPF}
          onChange={(e) =>
            setNovoAlunoCPF(e.target.value.replace(/\D/g, ""))
          }
          className="border p-2 mb-2 rounded w-full"
        />
        <button
          onClick={adicionarAluno}
          className="bg-blue-600 hover:bg-blue-700 transition-colors text-white px-3 py-1 rounded"
        >
          Cadastrar
        </button>
        {mensagem && <p className="text-green-500 mt-2">{mensagem}</p>}
      </motion.section>

      {/* Criar Tarefa */}
      <motion.section
        className="bg-white shadow p-4 rounded"
        whileHover={{ scale: 1.02 }}
      >
        <h2 className="text-xl font-semibold mb-2">Criar Tarefa</h2>
        <select
          value={alunoSelecionado}
          onChange={(e) => setAlunoSelecionado(e.target.value)}
          className="border p-2 mb-2 rounded w-full"
        >
          <option value="">Selecione um aluno</option>
          {db.usuarios
            .filter((u) => u.role === "aluno")
            .map((a) => (
              <option key={a.cpf} value={a.cpf}>
                {a.nome} ({a.cpf})
              </option>
            ))}
        </select>
        <input
          type="text"
          placeholder="Título da Tarefa"
          value={novaTarefaTitulo}
          onChange={(e) => setNovaTarefaTitulo(e.target.value)}
          className="border p-2 mb-2 rounded w-full"
        />
        <input
          type="text"
          placeholder="Descrição"
          value={novaTarefaDesc}
          onChange={(e) => setNovaTarefaDesc(e.target.value)}
          className="border p-2 mb-2 rounded w-full"
        />
        <button
          onClick={adicionarTarefa}
          className="bg-green-600 hover:bg-green-700 transition-colors text-white px-3 py-1 rounded"
        >
          Adicionar Tarefa
        </button>
      </motion.section>

      {/* Lista de Tarefas */}
      <motion.section
        className="bg-white shadow p-4 rounded"
        whileHover={{ scale: 1.02 }}
      >
        <h2 className="text-xl font-semibold mb-2">Tarefas dos Alunos</h2>
        <ul className="list-disc ml-6">
          {db.tarefas.map((t) => (
            <li key={t.id} className="mb-2">
              {t.titulo} - {t.alunoCpf} - Aprovação:{" "}
              <b>{t.aprovacaoProfessor}</b>
              <div className="mt-1 space-x-2">
                <button
                  onClick={() => aprovarTarefa(t.id)}
                  className="bg-green-500 hover:bg-green-600 transition-colors text-white px-2 py-1 rounded"
                >
                  Aprovar
                </button>
                <button
                  onClick={() => reprovarTarefa(t.id)}
                  className="bg-yellow-500 hover:bg-yellow-600 transition-colors text-white px-2 py-1 rounded"
                >
                  Reprovar
                </button>
              </div>
            </li>
          ))}
        </ul>
      </motion.section>
    </motion.div>
  )
};