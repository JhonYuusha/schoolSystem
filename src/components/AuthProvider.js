import { createContext, useContext, useState, useEffect } from "react"

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [db, setDb] = useState({
    usuarios: [
      { cpf: "11122233344", nome: "João", role: "aluno", senha: "11122233344", ra: "11122233344", telefone: "", email: "" },
      { cpf: "99988877766", nome: "Arthur Ribeiro", role: "professor", senha: "12345678", ra: "99988877766" }
    ],
    aulas: [],
    tarefas: [],
    chamadas: []
  })

  // Carrega dados do localStorage
  useEffect(() => {
    const localDb = localStorage.getItem("db")
    if (localDb) setDb(JSON.parse(localDb))
  }, [])

  // Salva dados no localStorage
  useEffect(() => {
    localStorage.setItem("db", JSON.stringify(db))
  }, [db])

  // Login por CPF ou RA
  const login = (identificador, senha) => {
    // Remove caracteres não numéricos para permitir apenas números
    const cleanId = identificador.replace(/\D/g, "")
    const u = db.usuarios.find(
      (u) => (u.cpf === cleanId || u.ra === cleanId) && u.senha === senha
    )
    if (u) setUser(u)
    return u
  }

  const logout = () => setUser(null)

  return (
    <AuthContext.Provider value={{ user, login, logout, db, setDb }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)