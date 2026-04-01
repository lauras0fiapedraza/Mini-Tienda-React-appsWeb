import { useNavigate } from 'react-router-dom'
import './NotFound.css'

function NotFound() {
    const navigate = useNavigate()

    return (
        <div className="container-404">
            <div className="container container-star">
                {[...Array(30)].map((_, i) => <div key={i} className="star-1"></div>)}
                {[...Array(30)].map((_, i) => <div key={i} className="star-2"></div>)}
            </div>

            <div className="container container-bird">
                {[...Array(6)].map((_, i) => (
                    <div key={i} className="bird bird-anim">
                        <div className="bird-container">
                            <div className="wing wing-left">
                                <div className="wing-left-top"></div>
                            </div>
                            <div className="wing wing-right">
                                <div className="wing-right-top"></div>
                            </div>
                        </div>
                    </div>
                ))}

                <div className="container-title">
                    <div className="title">
                        <span className="number">4</span>
                        <div className="moon">
                            <div className="face">
                                <div className="mouth"></div>
                                <div className="eyes">
                                    <div className="eye-left"></div>
                                    <div className="eye-right"></div>
                                </div>
                            </div>
                        </div>
                        <span className="number">4</span>
                    </div>
                    <p className="subtitle">Oops. Parece que tomaste el camino equivocado.</p>
                    <button onClick={() => navigate('/')}>Volver al inicio</button>
                </div>
            </div>
        </div>
    )
}

export default NotFound