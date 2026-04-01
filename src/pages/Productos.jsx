import { Link } from 'react-router-dom'
import './Productos.css'

const productos = [
    {
        id: 1,
        nombre: 'Sérum Facial',
        precio: '$85.000',
        mg: '30ml',
        imagen: 'https://i.pinimg.com/1200x/b1/5b/fd/b15bfdff7e5b2a9a35e020c1986932bf.jpg',
    },
    {
        id: 2,
        nombre: 'Crema Hidratante',
        precio: '$72.000',
        mg: '50ml',
        imagen: 'https://i.pinimg.com/736x/7e/2f/db/7e2fdbc1d249c4c22e91fb613813e68c.jpg',
    },
    {
        id: 3,
        nombre: 'Aceite Rosa Mosqueta',
        precio: '$95.000',
        mg: '20ml',
        imagen: 'https://i.pinimg.com/736x/92/2c/f7/922cf7bc4daa636891eed696ae1c5b4d.jpg',
    },
    {
        id: 4,
        nombre: 'Mascarilla de Arcilla',
        precio: '$58.000',
        mg: '100g',
        imagen: 'https://i.pinimg.com/1200x/30/77/3a/30773acccc141552d8f7911fc7547d02.jpg',
    },
]

function Productos() {
    return (
        <div className="productos-page">
            <div className="productos-header">
                <h1>Nuestros Productos</h1>
                <p>Belleza natural de calidad premium</p>
            </div>
            <div className="productos-grid">
                {productos.map(p => (
                    <div key={p.id} className="producto-card">
                        <div className="producto-imagen">
                            <img src={p.imagen} alt={p.nombre} />
                        </div>
                        <div className="producto-info">
                            <p className="producto-nombre">{p.nombre}</p>
                            <p className="producto-precio">{p.mg} — {p.precio}</p>
                            <div className="estrellas">★★★★★</div>
                            <Link to={`/productos/${p.id}`} className="btn-ver">
                                Ver Detalle ↗
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Productos