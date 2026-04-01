import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Login.css'

function Login({ onLogin }) {
    const [usuario, setUsuario] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState(false)
    const navigate = useNavigate()

    function handleSubmit(e) {
        e.preventDefault()
        if (usuario === 'admin' && password === '1234') {
            onLogin()
            navigate('/admin')
        } else {
            setError(true)
        }
    }

    return (
        <div className="login-page">
            <div className="login-card">
                <h1>Iniciar sesión 🔐</h1>
                <p>Solo el administrador puede acceder.</p>

                {error && (
                    <div className="login-error">
                        ❌ Usuario o contraseña incorrectos
                    </div>
                )}

                <div className="campo">
                    <label>Usuario</label>
                    <input
                        type="text"
                        value={usuario}
                        onChange={e => setUsuario(e.target.value)}
                        placeholder="admin"
                    />
                </div>
                <div className="campo">
                    <label>Contraseña</label>
                    <input
                        type="password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        placeholder="1234"
                    />
                </div>
                <button className="btn-enviar" onClick={handleSubmit}>
                    Entrar
                </button>
            </div>
        </div>
    )
}

export default Login