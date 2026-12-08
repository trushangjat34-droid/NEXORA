import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { isLoggedIn } from '../storage/auth'
import { Shell } from './Shell'
import { Landing } from '../pages/Landing'
import { Auth } from '../pages/Auth'
import { Dashboard } from '../pages/Dashboard'
import { Tools } from '../pages/Tools'
import { ToolWorkspace } from '../pages/ToolWorkspace'
import { Workspace } from '../pages/Workspace'
import { History } from '../pages/History'
import { Templates } from '../pages/Templates'
import { Settings } from '../pages/Settings'
import { Help } from '../pages/Help'

function Guard({ children }: { children: JSX.Element }) {
  const loc = useLocation()
  return isLoggedIn() ? children : <Navigate to="/auth" state={{ from: loc.pathname }} replace />
}

export function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/auth" element={<Auth />} />
      <Route path="/app" element={<Guard><Shell /></Guard>}>
        <Route index element={<Dashboard />} />
        <Route path="tools" element={<Tools />} />
        <Route path="tools/:toolId" element={<ToolWorkspace />} />
        <Route path="workspace" element={<Workspace />} />
        <Route path="history" element={<History />} />
        <Route path="templates" element={<Templates />} />
        <Route path="settings" element={<Settings />} />
        <Route path="help" element={<Help />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
