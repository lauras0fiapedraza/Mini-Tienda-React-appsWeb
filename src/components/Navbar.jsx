import { NavLink } from 'react-router-dom'
import './Navbar.css'

function Navbar({ estaLogueado }) {
    return (
        <nav className="navbar">
            <span className="navbar-logo">🌿 Belle</span>
            <div className="navbar-links">
                <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>Inicio</NavLink>
                <NavLink to="/productos" className={({ isActive }) => isActive ? 'active' : ''}>Productos</NavLink>
                <NavLink to="/contacto" className={({ isActive }) => isActive ? 'active' : ''}>Contacto</NavLink>
                {estaLogueado
                    ? <NavLink to="/admin" className={({ isActive }) => isActive ? 'active' : ''}>Admin</NavLink>
                    : <NavLink to="/login" className={({ isActive }) => isActive ? 'active' : ''}>Login</NavLink>
                }
            </div>
        </nav>
    )
}

export default Navbar