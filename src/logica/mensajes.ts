import { nombreFigura, type Mensaje } from './ronda'

export function textoMensaje(mensaje: Mensaje): string {
  switch (mensaje.tipo) {
    case 'rondaNueva':
      return 'Empezó una ronda nueva.'
    case 'primeraElegida':
      return 'Elegiste una tarjeta. Busca otra con la misma forma.'
    case 'parejaEncontrada': {
      const forma = nombreFigura[mensaje.figura].toLowerCase()
      return `¡Encontraste los ${forma}s! Falta ${mensaje.faltan} pareja.`
    }
    case 'noCoinciden':
      return 'Inténtalo otra vez. Busca dos figuras iguales.'
    case 'mismaTarjeta':
      return 'Esa es la misma tarjeta. Elige otra.'
    case 'yaEncontrada':
      return 'Esa pareja ya está encontrada.'
    case 'pista': {
      const forma = nombreFigura[mensaje.figura].toLowerCase()
      return mensaje.porSeleccion
        ? `Busca otro ${forma}, igual al que elegiste.`
        : `Mira los ${forma}s. Busca los dos iguales.`
    }
    case 'rondaCompleta':
      return '¡Encontraste las dos parejas!'
  }
}
