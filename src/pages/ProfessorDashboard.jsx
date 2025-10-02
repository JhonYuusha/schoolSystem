import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useAuth } from "../components/AuthProvider"
import { useNavigate } from "react-router-dom"

export default function ProfessorDashboard() {
  const { user, logout, db, setDb } = useAuth()
  const navigate = useNavigate()

  // ----- ALUNOS -----
  const [novoAlunoNome, setNovoAlunoNome] = useState("")
  const [novoAlunoCPF, setNovoAlunoCPF] = useState("")
  const [mensagem, setMensagem] = useState("")

  // ----- GRUPOS -----
  const [nomeGrupo, setNomeGrupo] = useState("")
  const [alunosSelecionados, setAlunosSelecionados] = useState([])

  // ----- TAREFAS -----
  const [novaTarefaTitulo, setNovaTarefaTitulo] = useState("")
  const [novaTarefaDesc, setNovaTarefaDesc] = useState("")
  const [grupoSelecionado, setGrupoSelecionado] = useState("")
  const [alunoSelecionado, setAlunoSelecionado] = useState("")

  // ----- NOTAS -----
  const [notaTarefaId, setNotaTarefaId] = useState("")
  const [notaAlunoCpf, setNotaAlunoCpf] = useState("")
  const [novaNota, setNovaNota] = useState("")

  // ----- DISCIPLINAS -----
  const [cursoNome, setCursoNome] = useState("")
  const [disciplina, setDisciplina] = useState("")

  // ----- CHAMADA -----
  const [presencas, setPresencas] = useState({})
  const hoje = new Date().toLocaleDateString()
  const chamadasHoje = db.chamadas?.filter(c => c.data === hoje) || []

  // ----- AULAS -----
  const [aulaTitulo, setAulaTitulo] = useState("")
  const [alunoAulaSelecionado, setAlunoAulaSelecionado] = useState("")
  const [grupoAulaSelecionado, setGrupoAulaSelecionado] = useState("")

// ================== PERSISTÊNCIA DO DB ==================
useEffect(() => {
  const dbSalvo = localStorage.getItem("db")
  if (dbSalvo) setDb(JSON.parse(dbSalvo))
}, [])

useEffect(() => {
  if (db && Object.keys(db).length > 0) {
    localStorage.setItem("db", JSON.stringify(db))
  }
}, [db])

  // ================= FUNÇÕES =================
  const adicionarAluno = () => {
    if (!novoAlunoNome || !novoAlunoCPF) {
      setMensagem("Preencha todos os campos")
      return
    }
    if (db.usuarios.find(u => u.cpf === novoAlunoCPF)) {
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

  const criarGrupo = () => {
    if (!nomeGrupo || alunosSelecionados.length === 0) {
      setMensagem("Informe o nome do grupo e selecione ao menos 1 aluno")
      return
    }
    const novoGrupo = {
      id: db.grupos?.length + 1 || 1,
      nome: nomeGrupo,
      alunos: alunosSelecionados,
    }
    setDb({ ...db, grupos: [...(db.grupos || []), novoGrupo] })
    setMensagem(`Grupo ${nomeGrupo} criado com sucesso!`)
    setNomeGrupo("")
    setAlunosSelecionados([])
  }

  const toggleAlunoGrupo = (cpf) => {
    setAlunosSelecionados(prev =>
      prev.includes(cpf) ? prev.filter(id => id !== cpf) : [...prev, cpf]
    )
  }

  const adicionarTarefa = () => {
    if (!novaTarefaTitulo || (!grupoSelecionado && !alunoSelecionado)) {
      setMensagem("Preencha título e selecione grupo ou aluno")
      return
    }
    const novaTarefa = {
      id: db.tarefas.length + 1,
      titulo: novaTarefaTitulo,
      descricao: novaTarefaDesc,
      grupoId: grupoSelecionado || null,
      alunoCpf: alunoSelecionado || null,
      status: "Pendente",
      nota: null
    }
    setDb({ ...db, tarefas: [...db.tarefas, novaTarefa] })
    setMensagem("Tarefa criada com sucesso!")
    setNovaTarefaTitulo("")
    setNovaTarefaDesc("")
    setGrupoSelecionado("")
    setAlunoSelecionado("")
  }

  const adicionarDisciplina = () => {
    if (!cursoNome || !disciplina) {
      setMensagem("Preencha curso e disciplina")
      return
    }
    let cursosAtualizados = db.cursos || []
    const idx = cursosAtualizados.findIndex(c => c.nome === cursoNome)
    if (idx >= 0) cursosAtualizados[idx].disciplinas.push(disciplina)
    else cursosAtualizados.push({ id: cursosAtualizados.length + 1, nome: cursoNome, disciplinas: [disciplina] })
    setDb({ ...db, cursos: cursosAtualizados })
    setMensagem(`Disciplina ${disciplina} adicionada ao curso ${cursoNome}`)
    setCursoNome("")
    setDisciplina("")
  }

  const definirNota = () => {
    if (!notaTarefaId || !notaAlunoCpf || novaNota === "") {
      setMensagem("Selecione tarefa, aluno e informe a nota")
      return
    }
    const tarefasAtualizadas = db.tarefas.map(t =>
      t.id === parseInt(notaTarefaId) &&
      (t.alunoCpf === notaAlunoCpf || (t.grupoId && db.grupos.find(g => g.id === t.grupoId)?.alunos.includes(notaAlunoCpf)))
        ? { ...t, nota: Number(novaNota), status: "Concluída" }
        : t
    )
    setDb({ ...db, tarefas: tarefasAtualizadas })
    setMensagem("Nota atribuída com sucesso!")
    setNotaTarefaId("")
    setNotaAlunoCpf("")
    setNovaNota("")
    navigate(`/aluno/${notaAlunoCpf}`)
  }

  const atribuirAula = () => {
    if (!aulaTitulo || (!alunoAulaSelecionado && !grupoAulaSelecionado)) {
      setMensagem("Preencha o título da aula e selecione aluno ou grupo")
      return
    }

    const novaAula = {
      id: db.aulas?.length + 1 || 1,
      titulo: aulaTitulo,
      alunos: []
    }

    if (alunoAulaSelecionado) {
      novaAula.alunos.push(alunoAulaSelecionado)
    } else if (grupoAulaSelecionado) {
      const grupo = db.grupos.find(g => g.id === parseInt(grupoAulaSelecionado))
      if (grupo) novaAula.alunos.push(...grupo.alunos)
    }

    setDb({ ...db, aulas: [...(db.aulas || []), novaAula] })
    setMensagem(`Aula "${aulaTitulo}" atribuída com sucesso!`)
    setAulaTitulo("")
    setAlunoAulaSelecionado("")
    setGrupoAulaSelecionado("")
  }

  // ================== RENDER ==================
  return (
    <motion.div
      className="p-6 space-y-6 relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Cabeçalho */}
      <motion.h1
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100 }}
        className="text-3xl font-bold"
      >
        Área do Professor: {user.nome}
      </motion.h1>
      <motion.button
        onClick={logout}
        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Sair
      </motion.button>
  

      {/* Cadastro de Aluno */}
      <motion.section className="card">
        <h2 className="titulo">Cadastrar Aluno</h2>
        <input type="text" placeholder="Nome" value={novoAlunoNome} onChange={e => setNovoAlunoNome(e.target.value)} className="input" />
        <input type="text" placeholder="CPF (só números)" value={novoAlunoCPF} onChange={e => setNovoAlunoCPF(e.target.value.replace(/\D/g, ""))} className="input" />
        <motion.button onClick={adicionarAluno} className="btn azul">Cadastrar</motion.button>
      </motion.section>

      {/* Criar Grupo */}
      <motion.section className="card">
        <h2 className="titulo">Criar Grupo</h2>
        <input type="text" placeholder="Nome do Grupo" value={nomeGrupo} onChange={e => setNomeGrupo(e.target.value)} className="input" />
        <div className="max-h-40 overflow-y-auto border p-2 rounded space-y-1">
          {db.usuarios.filter(u => u.role === "aluno").map(a => (
            <label key={a.cpf} className="flex items-center space-x-2">
              <input type="checkbox" checked={alunosSelecionados.includes(a.cpf)} onChange={() => toggleAlunoGrupo(a.cpf)} className="form-checkbox h-4 w-4 text-blue-600" />
              <span>{a.nome} ({a.ra})</span>
            </label>
          ))}
        </div>
        <motion.button onClick={criarGrupo} className="btn verde">Criar Grupo</motion.button>
      </motion.section>

      {/* Atribuir Aula */}
      <motion.section className="card">
        <h2 className="titulo">Atribuir Aula</h2>
        <input type="text" placeholder="Título da Aula" value={aulaTitulo} onChange={e => setAulaTitulo(e.target.value)} className="input" />
        <select value={grupoAulaSelecionado} onChange={e => setGrupoAulaSelecionado(e.target.value)} className="input">
          <option value="">Selecione um grupo (ou deixe vazio para aluno)</option>
          {db.grupos?.map(g => (<option key={g.id} value={g.id}>{g.nome}</option>))}
        </select>
        <select value={alunoAulaSelecionado} onChange={e => setAlunoAulaSelecionado(e.target.value)} className="input">
          <option value="">Selecione um aluno individual (opcional)</option>
          {db.usuarios.filter(u => u.role === "aluno").map(a => (<option key={a.cpf} value={a.cpf}>{a.nome}</option>))}
        </select>
        <motion.button onClick={atribuirAula} className="btn azul">Atribuir Aula</motion.button>
      </motion.section>

      {/* Criar Tarefa */}
      <motion.section className="card">
        <h2 className="titulo">Criar Tarefa</h2>
        <select value={grupoSelecionado} onChange={e => setGrupoSelecionado(e.target.value)} className="input">
          <option value="">Selecione um grupo (ou deixe vazio para aluno)</option>
          {db.grupos?.map(g => (<option key={g.id} value={g.id}>{g.nome}</option>))}
        </select>
        <select value={alunoSelecionado} onChange={e => setAlunoSelecionado(e.target.value)} className="input">
          <option value="">Selecione um aluno individual (opcional)</option>
          {db.usuarios.filter(u => u.role === "aluno").map(a => (<option key={a.cpf} value={a.cpf}>{a.nome}</option>))}
        </select>
        <input type="text" placeholder="Título" value={novaTarefaTitulo} onChange={e => setNovaTarefaTitulo(e.target.value)} className="input" />
        <input type="text" placeholder="Descrição" value={novaTarefaDesc} onChange={e => setNovaTarefaDesc(e.target.value)} className="input" />
        <motion.button onClick={adicionarTarefa} className="btn verde">Criar Tarefa</motion.button>
      </motion.section>

      {/* Definir Nota */}
      <motion.section className="card">
        <h2 className="titulo">Definir Nota</h2>
        <select value={notaTarefaId} onChange={e => setNotaTarefaId(e.target.value)} className="input">
          <option value="">Selecione a tarefa</option>
          {db.tarefas.filter(t => t.status !== "Concluída").map(t => (<option key={t.id} value={t.id}>{t.titulo}</option>))}
        </select>
        <select value={notaAlunoCpf} onChange={e => setNotaAlunoCpf(e.target.value)} className="input">
          <option value="">Selecione o aluno</option>
          {db.usuarios.filter(u => u.role === "aluno").map(a => (<option key={a.cpf} value={a.cpf}>{a.nome}</option>))}
        </select>
        <input type="number" placeholder="Nota" value={novaNota} onChange={e => setNovaNota(e.target.value)} className="input" />
        <motion.button onClick={definirNota} className="btn azul">Atribuir Nota</motion.button>
      </motion.section>

      {/* Disciplinas */}
      <motion.section className="card">
        <h2 className="titulo">Adicionar Disciplina</h2>
        <input type="text" placeholder="Curso" value={cursoNome} onChange={e => setCursoNome(e.target.value)} className="input" />
        <input type="text" placeholder="Disciplina" value={disciplina} onChange={e => setDisciplina(e.target.value)} className="input" />
        <motion.button onClick={adicionarDisciplina} className="btn azul">Adicionar</motion.button>
      </motion.section>

      {/* Chamada */}
      <motion.section className="card">
        <h2 className="titulo mb-2">Chamada</h2>
        <div className="max-h-48 overflow-y-auto space-y-2">
          {db.usuarios.filter(u => u.role === "aluno")
            .filter(u => !chamadasHoje.some(c => c.cpf === u.cpf))
            .map(aluno => (
              <label key={aluno.cpf} className="flex items-center space-x-2 p-2 border-b rounded">
                <input
                  type="checkbox"
                  checked={presencas[aluno.cpf] === "Presente"}
                  onChange={() => setPresencas(prev => ({ ...prev, [aluno.cpf]: prev[aluno.cpf] === "Presente" ? undefined : "Presente" }))}
                  className="form-checkbox h-4 w-4 text-green-600"
                />
                <span>{aluno.nome} ({aluno.ra})</span>
              </label>
            ))}
        </div>
        <motion.button
          onClick={() => {
            const registros = Object.entries(presencas)
              .filter(([_, status]) => status === "Presente")
              .map(([cpf, status]) => ({ aluno: db.usuarios.find(u => u.cpf === cpf)?.nome || cpf, cpf, status, data: hoje }))
            if (registros.length === 0) {
              setMensagem("Nenhum aluno selecionado")
              return
            }
            setDb({ ...db, chamadas: [...(db.chamadas || []), ...registros] })
            setPresencas({})
            setMensagem("Chamada registrada com sucesso!")
            setTimeout(() => setMensagem(""), 3000)
          }}
          className="btn verde mt-3"
        >
          Salvar Chamada
        </motion.button>
      </motion.section>

      {/* ================== HISTÓRICO DE CHAMADAS ================== */}
      <motion.section className="card">
        <h2 className="titulo mb-2">Histórico de Chamada</h2>
        <div className="max-h-48 overflow-y-auto space-y-2">
          {db.chamadas?.length > 0 ? (
            db.chamadas
              .sort((a, b) => new Date(b.data) - new Date(a.data))
              .map((chamada, idx) => (
                <div key={idx} className="p-2 border-b rounded flex justify-between">
                  <span>{chamada.aluno} ({chamada.cpf})</span>
                  <span className="text-gray-500 text-sm">{chamada.data}</span>
                </div>
              ))
          ) : (
            <p className="text-gray-500">Nenhuma chamada registrada ainda.</p>
          )}
        </div>
      </motion.section>

      <AnimatePresence>
        {mensagem && (
          <motion.p className="text-green-600 font-semibold mt-2" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            {mensagem}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  )
}