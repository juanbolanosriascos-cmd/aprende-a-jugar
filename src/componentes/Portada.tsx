import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BotonAccion, useFocoEncabezado } from './Controles'
import { ParejaIlustrada } from './Ilustraciones'

function Ejemplo() {
  const [repeticion, repetir] = useState(0)
  return <div className="demostracion">
    <ParejaIlustrada key={repeticion} />
    <BotonAccion icono="repetir" className="repetir" onClick={() => repetir(repeticion + 1)}>
      Ver ejemplo otra vez
    </BotonAccion>
  </div>
}

export function Portada() {
  const titulo = useFocoEncabezado()
  const navegar = useNavigate()
  return <main className="portada">
    <div className="presentacion">
      <h1 tabIndex={-1} ref={titulo}>
        Encuentra <span>la pareja
          <svg viewBox="0 0 340 24" aria-hidden="true">
            <path d="M8 17Q133-10 327 11Q335 14 329 19Q118 6 12 23Q-3 24 8 17" fill="#ffbf33"/>
          </svg>
        </span>
      </h1>
      <p>Elige dos tarjetas con figuras iguales.</p>
    </div>
    <BotonAccion icono="jugar" className="principal jugar" onClick={() => navegar('/parejas')}>Jugar</BotonAccion>
    <Ejemplo />
  </main>
}
