import { useNavigate } from 'react-router-dom'
import './Admin.css'

function Admin({ onLogout }) {
    const navigate = useNavigate()

    function handleLogout() {
        onLogout()
        navigate('/')
    }

    return (
        <div className="admin-page">

            <div className="admin-header">
                <div>
                    <h1>Panel de Administración 🛠️</h1>
                    <p>Bienvenido de nuevo, admin</p>
                </div>
                <button className="btn-logout" onClick={handleLogout}>
                    Cerrar sesión
                </button>
            </div>

            <div className="admin-stats">
                <div className="stat-card">
                    <span className="stat-icono">📦</span>
                    <span className="stat-numero">4</span>
                    <span className="stat-label">Productos activos</span>
                </div>
                <div className="stat-card">
                    <span className="stat-icono">📬</span>
                    <span className="stat-numero">3</span>
                    <span className="stat-label">Mensajes nuevos</span>
                </div>
                <div className="stat-card">
                    <span className="stat-icono">👤</span>
                    <span className="stat-numero">12</span>
                    <span className="stat-label">Usuarios registrados</span>
                </div>
            </div>

            <div className="admin-panel">

                <div className="panel-card">
                    <h2>📦 Productos recientes</h2>
                    <div className="panel-item">
                        <span>Sérum Facial</span>
                        <span className="badge badge-verde">Activo</span>
                    </div>
                    <div className="panel-item">
                        <span>Crema Hidratante</span>
                        <span className="badge badge-verde">Activo</span>
                    </div>
                    <div className="panel-item">
                        <span>Aceite Rosa Mosqueta</span>
                        <span className="badge badge-rosa">Agotado</span>
                    </div>
                    <div className="panel-item">
                        <span>Mascarilla de Arcilla</span>
                        <span className="badge badge-verde">Activo</span>
                    </div>
                </div>

                <div className="panel-card">
                    <h2>📬 Mensajes recientes</h2>
                    <div className="panel-item">
                        <span>María García</span>
                        <span className="badge badge-morado">Nuevo</span>
                    </div>
                    <div className="panel-item">
                        <span>Carlos López</span>
                        <span className="badge badge-morado">Nuevo</span>
                    </div>
                    <div className="panel-item">
                        <span>Ana Martínez</span>
                        <span className="badge badge-rosa">Leído</span>
                    </div>
                    <div className="panel-item">
                        <span>Luis Pérez</span>
                        <span className="badge badge-rosa">Leído</span>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Admin