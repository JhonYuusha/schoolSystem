import { Navigate } from "react-router-dom"
import { useAuth } from "./AuthProvider"

export default function PrivateRoute({ children, perfil }) {
  const { user } = useAuth()

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (perfil && user.role !== perfil) {
    return <Navigate to="/login" replace />
  }

  return children
};