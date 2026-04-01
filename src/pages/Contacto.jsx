import { useState } from 'react'
import './Contacto.css'

function Contacto() {
    const [formulario, setFormulario] = useState({
        nombre: '',
        email: '',
        mensaje: '',
    })
    const [enviado, setEnviado] = useState(false)

    function handleChange(e) {
        setFormulario({ ...formulario, [e.target.name]: e.target.value })
    }

    function handleSubmit(e) {
        e.preventDefault()
        console.log('Formulario enviado:', formulario)
        setEnviado(true)
        setFormulario({ nombre: '', email: '', mensaje: '' })
    }

    return (
        <div className="contacto-page">
            <h1>Contáctanos 💬</h1>
            <p>Escríbenos y te responderemos lo antes posible.</p>

            {enviado && (
                <div className="mensaje-exito">
                    ✅ Mensaje enviado correctamente. ¡Gracias!
                </div>
            )}

            <div className="formulario">
                <div className="campo">
                    <label>Nombre</label>
                    <input
                        type="text"
                        name="nombre"
                        value={formulario.nombre}
                        onChange={handleChange}
                        placeholder="Tu nombre"
                    />
                </div>
                <div className="campo">
                    <label>Correo electrónico</label>
                    <input
                        type="email"
                        name="email"
                        value={formulario.email}
                        onChange={handleChange}
                        placeholder="tu@correo.com"
                    />
                </div>
                <div className="campo">
                    <label>Mensaje</label>
                    <textarea
                        name="mensaje"
                        value={formulario.mensaje}
                        onChange={handleChange}
                        placeholder="¿En qué podemos ayudarte?"
                    />
                </div>
                <button className="btn-enviar" onClick={handleSubmit}>
                    Enviar mensaje →
                </button>
            </div>
        </div>
    )
}

export default Contacto