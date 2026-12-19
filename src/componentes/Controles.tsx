import { useEffect, useRef, useState, type ComponentProps } from 'react'

const iconos = {
  jugar: <path fill="currentColor" stroke="none" d="M5 4.7Q5 1.5 8 3l13 7.3q2.5 1.7 0 3.4L8 21q-3 1.5-3-1.7Z"/>,
  repetir: <path d="M3 10a9 9 0 1 1 2 8M3 4v6h6"/>,
  ajustes: <><path d="M3 7h5m6 0h7M3 17h9m6 0h3"/><circle cx="11" cy="7" r="3"/><circle cx="15" cy="17" r="3"/></>,
  cerrar: <path d="m5 5 14 14M5 19 19 5"/>,
  listo: <path d="m4 12 5 5L20 6"/>,
  casa: <path d="M3 10 12 3l9 7v9q0 2-2 2h-5v-7h-4v7H5q-2 0-2-2Z"/>,
  pista: <path d="M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9Zm1 4h4m-2-4v-6m-2-2 2 2 2-2"/>,
}

export function Icono({ tipo }: { tipo: keyof typeof iconos }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="icono" fill="none"
    stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">{iconos[tipo]}</svg>
}

export function BotonAccion({ icono, children, className = '', ...props }:
  ComponentProps<'button'> & { icono: keyof typeof iconos }) {
  return <button type="button" className={'boton ' + className} {...props}>
    <Icono tipo={icono} />{children}
  </button>
}

export function useFocoEncabezado() {
  const titulo = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    document.documentElement.scrollTop = 0
    titulo.current?.focus({ preventScroll: true })
  }, [])
  return titulo
}

const opciones = {
  texto: 'Texto más grande',
  contraste: 'Más contraste',
  quieto: 'Reducir movimiento',
}

export function Cabecera() {
  const dialogo = useRef<HTMLDialogElement>(null)
  const [ajustes, cambiar] = useState({ texto: false, contraste: false, quieto: false })
  useEffect(() => {
    const clases = Object.keys(ajustes) as (keyof typeof ajustes)[]
    for (const clase of clases) document.documentElement.classList.toggle(clase, ajustes[clase])
    return () => document.documentElement.classList.remove(...clases)
  }, [ajustes])

  return <header className="cabecera flex items-center justify-between gap-3">
    <div className="marca flex items-center">
      <img src={import.meta.env.BASE_URL + 'figuras.svg'} alt="" width="52" height="49" />
      <span>Aprende a <strong>Jugar</strong></span>
    </div>
    <BotonAccion icono="ajustes" className="ajustes" aria-label="Ajustes"
      aria-haspopup="dialog" onClick={() => dialogo.current?.showModal()}>
      <span>Ajustes</span>
    </BotonAccion>
    <dialog ref={dialogo} aria-labelledby="titulo-ajustes" onClick={e => {
      if (e.target === dialogo.current) dialogo.current?.close()
    }}>
      <div className="panel">
        <div className="mb-4 flex items-center justify-between gap-2">
          <h2 id="titulo-ajustes">Ajustes</h2>
          <button className="cerrar" aria-label="Cerrar ajustes" onClick={() => dialogo.current?.close()}>
            <Icono tipo="cerrar" />
          </button>
        </div>
        {Object.entries(opciones).map(([clave, texto]) => {
          const activo = ajustes[clave as keyof typeof ajustes]
          return <button key={clave} role="switch" aria-checked={activo} className="opcion"
            onClick={() => cambiar({ ...ajustes, [clave]: !activo })}>
            {texto}<span className="interruptor">{activo && <Icono tipo="listo" />}</span>
          </button>
        })}
        <BotonAccion icono="listo" className="principal w-full mt-5" onClick={() => dialogo.current?.close()}>Listo</BotonAccion>
      </div>
    </dialog>
  </header>
}
