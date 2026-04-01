import { useParams, useNavigate } from 'react-router-dom'
import './Detalle.css'

const productos = {
    1: {
        nombre: 'Sérum Facial',
        precio: '$85.000',
        mg: '30ml',
        descripcion: 'Sérum concentrado con vitamina C y ácido hialurónico. Ilumina, hidrata y reduce las líneas de expresión con uso continuo. Ideal para todo tipo de piel.',
        imagen: 'https://i.pinimg.com/1200x/b1/5b/fd/b15bfdff7e5b2a9a35e020c1986932bf.jpg',
    },
    2: {
        nombre: 'Crema Hidratante',
        precio: '$72.000',
        mg: '50ml',
        descripcion: 'Crema de hidratación profunda con aloe vera y manteca de karité. Deja tu piel suave, nutrida y radiante durante todo el día.',
        imagen: 'https://i.pinimg.com/736x/7e/2f/db/7e2fdbc1d249c4c22e91fb613813e68c.jpg',
    },
    3: {
        nombre: 'Aceite Rosa Mosqueta',
        precio: '$95.000',
        mg: '20ml',
        descripcion: 'Aceite puro de rosa mosqueta prensado en frío. Regenera la piel, reduce cicatrices y manchas. Rico en vitaminas A y C.',
        imagen: 'https://i.pinimg.com/736x/92/2c/f7/922cf7bc4daa636891eed696ae1c5b4d.jpg',
    },
    4: {
        nombre: 'Mascarilla de Arcilla',
        precio: '$58.000',
        mg: '100g',
        descripcion: 'Mascarilla purificante de arcilla verde con extracto de pepino. Limpia profundamente los poros y controla el exceso de grasa.',
        imagen: 'https://i.pinimg.com/1200x/30/77/3a/30773acccc141552d8f7911fc7547d02.jpg',
    },
}

function Detalle() {
    const { id } = useParams()
    const navigate = useNavigate()
    const producto = productos[id]

    if (!producto) return <p>Producto no encontrado.</p>

    return (
        <div className="detalle-page">
            <div className="detalle-imagen">
                <img src={producto.imagen} alt={producto.nombre} />
            </div>
            <div className="detalle-info">
                <h1>{producto.nombre}</h1>
                <div className="detalle-estrellas">★★★★★</div>
                <p className="detalle-precio">{producto.precio} / {producto.mg}</p>
                <p className="detalle-descripcion">{producto.descripcion}</p>
                <button className="btn-carrito">🛒 Agregar al carrito</button>
                <button className="btn-volver" onClick={() => navigate(-1)}>← Volver</button>
            </div>
        </div>
    )
}

export default Detalle