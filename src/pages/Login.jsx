import { useState } from "react"
import { useAuth } from "../components/AuthProvider"
import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [cpf, setCpf] = useState("")
  const [senha, setSenha] = useState("")
  const [error, setError] = useState("")

  const handleLogin = (e) => {
    e.preventDefault()
    if (senha.length < 8) {
      setError("A senha deve ter pelo menos 8 caracteres")
      return
    }

    const user = login(cpf, senha)
    if (!user) {
      setError("Usuário ou senha inválidos")
    } else {
      navigate(user.role === "aluno" ? "/aluno" : "/professor")
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-400 to-purple-600">
      <motion.div
        className="bg-white rounded-3xl shadow-2xl p-12 w-full max-w-md"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl font-bold text-center mb-8 text-blue-600">
          Sistema de Aulas
        </h1>

        {error && <p className="text-red-500 mb-4 text-center">{error}</p>}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block mb-2 font-medium text-gray-700">CPF/RA</label>
            <input
              type="text"
              value={cpf}
              onChange={(e) => setCpf(e.target.value.replace(/\D/g, ""))}
              placeholder="Digite seu CPF"
              className="border border-gray-300 p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-gray-700">Senha</label>
            <input
              type="password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="Digite sua senha"
              className="border border-gray-300 p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            />
          </div>

          <motion.button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Entrar
          </motion.button>
        </form>

        <p className="mt-6 text-center text-gray-500 text-sm">
          RA de teste aluno: <b>11122233344</b>, senha: <b>11122233345</b>
        </p>
        <p className="text-center text-gray-500 text-sm">
          CPF de teste professor: <b>99988877766</b>, senha: <b>12345678</b>
        </p>
      </motion.div>
    </div>
  )
}