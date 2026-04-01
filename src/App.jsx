import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import RutaProtegida from './components/RutaProtegida'
import Home from './pages/Home'
import Productos from './pages/Productos'
import Detalle from './pages/Detalle'
import Contacto from './pages/Contacto'
import Login from './pages/Login'
import Admin from './pages/Admin'
import NotFound from './pages/NotFound'

function App() {
  const [estaLogueado, setEstaLogueado] = useState(false)

  return (
    <>
      <Navbar estaLogueado={estaLogueado} />
      <main>
        <Routes>
          <Route path="/"              element={<Home />} />
          <Route path="/productos"     element={<Productos />} />
          <Route path="/productos/:id" element={<Detalle />} />
          <Route path="/contacto"      element={<Contacto />} />
          <Route path="/login"         element={<Login onLogin={() => setEstaLogueado(true)} />} />
          <Route path="/admin"         element={
            <RutaProtegida estaLogueado={estaLogueado}>
              <Admin onLogout={() => setEstaLogueado(false)} />
            </RutaProtegida>
          } />
          <Route path="*"              element={<NotFound />} />
        </Routes>
      </main>
    </>
  )
}

export default App