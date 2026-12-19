import { useEffect, useRef, type Ref } from 'react'
import { useNavigate } from 'react-router-dom'
import { useRonda } from '../contexto/RondaContext'
import { estaCompleta, nombreAccesible, nombreFigura, puedePedirPista, type Tarjeta } from '../logica/ronda'
import { textoMensaje } from '../logica/mensajes'
import { BotonAccion, Icono, useFocoEncabezado } from './Controles'
import { FiguraSvg } from './Ilustraciones'

function TarjetaFigura({ tarjeta, ref }: { tarjeta: Tarjeta, ref?: Ref<HTMLButtonElement> }) {
  const { estado, enviar } = useRonda()
  const { figura, id } = tarjeta
  const seleccionada = estado.seleccion.includes(id)
  const resuelta = estado.resueltas.includes(figura)
  const pista = estado.pista === figura
  return <button type="button" ref={ref} className="tarjeta"
    data-resuelta={resuelta} data-pista={pista} aria-pressed={seleccionada}
    aria-label={nombreAccesible(estado, id)} onClick={() => enviar({ tipo: 'seleccionar', id })}>
    <FiguraSvg figura={figura} />
    <span className="detalle">
      <span className="nombre">{nombreFigura[figura]} </span>
      {seleccionada && <span className="etiqueta">Seleccionada </span>}
      {resuelta && <span className="etiqueta"><Icono tipo="listo" />Pareja encontrada</span>}
      {pista && <span className="etiqueta"><Icono tipo="pista" />Pista</span>}
    </span>
  </button>
}

function Tablero({ primera }: { primera: Ref<HTMLButtonElement> }) {
  const { estado } = useRonda()
  return <div className="tablero" role="group" aria-label="Tarjetas">
    {estado.tarjetas.map((tarjeta, i) =>
      <TarjetaFigura key={tarjeta.id} tarjeta={tarjeta} ref={i === 0 ? primera : null} />
    )}
  </div>
}

function MensajeEstado() {
  const { estado } = useRonda()
  return <div role="status" aria-live="polite" aria-atomic="true" className="mensaje">
    {estado.mensaje.tipo === 'rondaCompleta' && <Icono tipo="listo" />}
    {textoMensaje(estado.mensaje)}
  </div>
}

export function PantallaJuego() {
  const { estado, enviar } = useRonda()
  const navegar = useNavigate()
  const titulo = useFocoEncabezado()
  const repetir = useRef<HTMLButtonElement>(null)
  const primera = useRef<HTMLButtonElement>(null)
  const completa = estaCompleta(estado)
  const estabaCompleta = useRef(completa)

  useEffect(() => {
    if (estabaCompleta.current !== completa) {
      const destino = completa ? repetir : primera
      destino.current?.focus()
      estabaCompleta.current = completa
    }
  }, [completa])

  return <main className="juego" data-completa={completa}>
    <h1 ref={titulo} tabIndex={-1}>Encuentra <span>la pareja</span></h1>
    <p className="consigna">Elige dos tarjetas con figuras iguales.</p>
    <Tablero primera={primera} />
    <div className="acciones">
      <BotonAccion icono="pista" className="pista" disabled={!puedePedirPista(estado)}
        onClick={() => enviar({ tipo: 'pedirPista' })}>Pista</BotonAccion>
      <BotonAccion ref={repetir} icono="repetir" className={completa ? 'principal' : ''}
        onClick={() => enviar({ tipo: 'reiniciar' })}>
        {completa ? 'Volver a jugar' : 'Reiniciar'}
      </BotonAccion>
      <BotonAccion icono="casa" onClick={() => navegar('/')}>Volver al inicio</BotonAccion>
    </div>
    <MensajeEstado />
  </main>
}
