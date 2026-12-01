import { Routes, Route, useLocation } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import Header from './components/layout/Header/Header'
import { navGroups, footerItems } from './components/layout/Sidebar/navItems'
import Dashboard from './pages/Dashboard/Dashboard'
import Login from './pages/Login/Login'
import Cadastro from './pages/Register/Register'
import Transacoes from './pages/Transacoes/Transacoes'

// Provisório para as páginas que ainda não migramos
function EmConstrucao() {
  const { pathname } = useLocation()
  const todos = [...navGroups.flatMap((grupo) => grupo.items), ...footerItems]
  const item = todos.find((i) => i.to === pathname)

  return <Header title={item?.label ?? 'Página'} subtitle="Em construção" />
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/cadastro" element={<Cadastro />} />

      <Route element={<AppLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/transacoes" element={<Transacoes />} />
        <Route path="*" element={<EmConstrucao />} />
      </Route>
    </Routes>
  )
}
