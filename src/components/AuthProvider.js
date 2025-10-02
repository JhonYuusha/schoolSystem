import { createContext, useContext, useState, useEffect } from "react";
import bcrypt from "bcryptjs";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [db, setDb] = useState({
    usuarios: [
      {
        cpf: "11122233345",
        nome: "João@",
        role: "aluno",
        senha: bcrypt.hashSync("11122233345", 10),
        ra: "11122233344",
        telefone: "",
        email: ""
      },
      {
        cpf: "111222333665",
        nome: "Ana@",
        role: "aluno",
        senha: bcrypt.hashSync("111222333665", 10),
        ra: "111222333666",
        telefone: "",
        email: ""
      },
      {
        cpf: "99988877766",
        nome: "Arthur Ribeiro",
        role: "professor",
        senha: bcrypt.hashSync("12345678", 10),
        ra: "99988877766"
      }
    ],
    aulas: [],
    tarefas: [],
    chamadas: [],
    grupos: [],
    disciplinas: []
  });

  // Carrega do localStorage
  useEffect(() => {
    const localDb = localStorage.getItem("db");
    if (localDb) {
      const parsedDb = JSON.parse(localDb);
      setDb(parsedDb);

      const userSalvo = localStorage.getItem("user");
      if (userSalvo) {
        const userObj = JSON.parse(userSalvo);
        const u = parsedDb.usuarios.find(u => u.cpf === userObj.cpf);
        if (u) {
          setUser(u);
          console.log(`Usuário restaurado: ${u.nome}, hash da senha:`, u.senha);
        }
      }
    }
  }, []);

  // Salva db e usuário no localStorage
  useEffect(() => {
    localStorage.setItem("db", JSON.stringify(db));
    if (user) localStorage.setItem("user", JSON.stringify(user));
    else localStorage.removeItem("user");
  }, [db, user]);

  // Login
  const login = (raOuCpf, senha) => {
    const u = db.usuarios.find(u => u.ra === raOuCpf || u.cpf === raOuCpf);
    if (u && bcrypt.compareSync(senha, u.senha)) {
      setUser(u);
      console.log(`Usuário logado: ${u.nome}, hash da senha:`, u.senha); // <-- hash no login
      return u;
    }
    return null;
  };

  // Alterar senha
  const alterarSenha = (cpf, novaSenha) => {
    const updatedUsuarios = db.usuarios.map(u =>
      u.cpf === cpf ? { ...u, senha: bcrypt.hashSync(novaSenha, 10) } : u
    );
    setDb({ ...db, usuarios: updatedUsuarios });

    if (user?.cpf === cpf) {
      const userAtualizado = updatedUsuarios.find(u => u.cpf === cpf);
      setUser(userAtualizado);
      console.log(`Senha alterada do usuário ${userAtualizado.nome}, hash nova:`, userAtualizado.senha); // <-- hash ao alterar
    }
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout, db, setDb, alterarSenha }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);