import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
    return (
        <div>
            <div className='hero-wrapper'>
            <section className="hero">
                <div className="hero-texto">
                    <h1>Belleza Natural, desde el Corazón</h1>
                    <p>
                        Productos de belleza premium elaborados con ingredientes
                        naturales que cuidan tu piel sin químicos agresivos.
                    </p>
                    <ul className="hero-lista">
                        <li>Ingredientes 100% naturales</li>
                        <li>Sin parabenos ni sulfatos</li>
                        <li>Cruelty free</li>
                        <li>Empaque sostenible</li>
                    </ul>
                    <Link to="/productos" className="btn-hero">Ver Productos</Link>
                </div>
                <div className="hero-imagen">
                    <img src="https://i.pinimg.com/1200x/7c/8f/65/7c8f655006fec5c3cfcc0eadf7bac01d.jpg" alt="Producto destacado" />
                </div>
            </section>
            </div>

            <section className="seccion-destacados">
                <h2>¿Por qué elegirnos?</h2>
                <p>Comprometidos con tu bienestar y el del planeta</p>
                <div className="grid-destacados">
                    <div className="card-destacado">
                        <span>🌿</span>
                        <h3>100% Natural</h3>
                        <p>Solo usamos ingredientes de origen natural y sostenible</p>
                    </div>
                    <div className="card-destacado">
                        <span>🐰</span>
                        <h3>Cruelty Free</h3>
                        <p>Nunca probamos en animales, siempre ético</p>
                    </div>
                    <div className="card-destacado">
                        <span>♻️</span>
                        <h3>Eco Packaging</h3>
                        <p>Empaque biodegradable y reciclable</p>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Home