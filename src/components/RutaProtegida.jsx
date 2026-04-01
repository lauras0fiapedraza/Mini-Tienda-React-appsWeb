import { Navigate } from 'react-router-dom'

function RutaProtegida({ estaLogueado, children }) {
    if (!estaLogueado) {
        return <Navigate to="/login" />
    }
    return children
}

export default RutaProtegida