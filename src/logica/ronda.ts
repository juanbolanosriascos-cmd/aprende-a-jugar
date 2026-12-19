export type Figura = 'circulo' | 'triangulo'

export interface Tarjeta {
  id: number
  figura: Figura
}

export type Mensaje =
  | { tipo: 'rondaNueva' }
  | { tipo: 'primeraElegida' }
  | { tipo: 'parejaEncontrada'; figura: Figura; faltan: number }
  | { tipo: 'noCoinciden' }
  | { tipo: 'mismaTarjeta' }
  | { tipo: 'yaEncontrada'; figura: Figura }
  | { tipo: 'pista'; figura: Figura; porSeleccion: boolean }
  | { tipo: 'rondaCompleta' }

export interface EstadoRonda {
  tarjetas: readonly Tarjeta[]
  seleccion: readonly number[]
  resueltas: readonly Figura[]
  pista: Figura | null
  mensaje: Mensaje
}

export type Accion =
  | { tipo: 'seleccionar'; id: number }
  | { tipo: 'pedirPista' }
  | { tipo: 'reiniciar' }

export const nombreFigura: Record<Figura, string> = {
  circulo: 'Círculo',
  triangulo: 'Triángulo',
}

const posiciones = ['primera', 'segunda', 'tercera', 'cuarta']

export function estadoInicial(): EstadoRonda {
  return {
    tarjetas: [
      { id: 0, figura: 'circulo' },
      { id: 1, figura: 'triangulo' },
      { id: 2, figura: 'circulo' },
      { id: 3, figura: 'triangulo' },
    ],
    seleccion: [],
    resueltas: [],
    pista: null,
    mensaje: { tipo: 'rondaNueva' },
  }
}

export function estaCompleta(estado: EstadoRonda): boolean {
  return estado.resueltas.length === estado.tarjetas.length / 2
}

export function puedePedirPista(estado: EstadoRonda): boolean {
  return !estaCompleta(estado)
}

export function nombreAccesible(estado: EstadoRonda, id: number): string {
  const tarjeta = estado.tarjetas[id]
  if (!tarjeta) return ''

  // Primero el texto visible completo, después la posición para distinguir las dos figuras.
  const nombre = [nombreFigura[tarjeta.figura]]
  if (estado.seleccion.includes(id)) nombre.push('seleccionada')
  if (estado.resueltas.includes(tarjeta.figura)) nombre.push('pareja encontrada')
  if (estado.pista === tarjeta.figura) nombre.push('pista')
  nombre.push(posiciones[id] + ' tarjeta')
  return nombre.join(', ')
}

export function reducir(estado: EstadoRonda, accion: Accion): EstadoRonda {
  if (accion.tipo === 'reiniciar') return estadoInicial()

  const { tarjetas, seleccion, resueltas } = estado
  const primera = tarjetas[seleccion[0]]

  if (accion.tipo === 'pedirPista') {
    const objetivo = primera ?? tarjetas.find(t => !resueltas.includes(t.figura))
    if (!objetivo) return estado
    return {
      ...estado,
      pista: objetivo.figura,
      mensaje: { tipo: 'pista', figura: objetivo.figura, porSeleccion: Boolean(primera) },
    }
  }

  const tarjeta = tarjetas[accion.id]
  if (!tarjeta) return estado
  const { id, figura } = tarjeta

  // Una tarjeta ya resuelta nunca interrumpe el intento en curso.
  if (resueltas.includes(figura)) {
    return { ...estado, mensaje: { tipo: 'yaEncontrada', figura } }
  }
  if (!primera) {
    return { ...estado, seleccion: [id], pista: null, mensaje: { tipo: 'primeraElegida' } }
  }

  const finIntento = { ...estado, seleccion: [], pista: null }
  if (primera.id === id) return { ...finIntento, mensaje: { tipo: 'mismaTarjeta' } }
  if (primera.figura !== figura) return { ...finIntento, mensaje: { tipo: 'noCoinciden' } }

  const parejas = [...resueltas, figura]
  const faltan = tarjetas.length / 2 - parejas.length
  return {
    ...finIntento,
    resueltas: parejas,
    mensaje: faltan === 0
      ? { tipo: 'rondaCompleta' }
      : { tipo: 'parejaEncontrada', figura, faltan },
  }
}
