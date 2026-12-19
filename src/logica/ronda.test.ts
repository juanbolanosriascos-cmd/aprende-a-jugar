import { describe, expect, it } from 'vitest'
import * as fc from 'fast-check'
import {
  estadoInicial, estaCompleta, nombreAccesible, puedePedirPista, reducir,
  type Accion, type EstadoRonda,
} from './ronda'
import { textoMensaje } from './mensajes'

const elegir = (estado: EstadoRonda, id: number) => reducir(estado, { tipo: 'seleccionar', id })
const pista = (estado: EstadoRonda) => reducir(estado, { tipo: 'pedirPista' })

const arbAccion = fc.oneof(
  { weight: 6, arbitrary: fc.integer({ min: 0, max: 3 }).map((id): Accion => ({ tipo: 'seleccionar', id })) },
  { weight: 2, arbitrary: fc.constant<Accion>({ tipo: 'pedirPista' }) },
  { weight: 1, arbitrary: fc.constant<Accion>({ tipo: 'reiniciar' }) },
)
const arbSecuencia = fc.array(arbAccion, { maxLength: 30 })
const arbEstado = arbSecuencia.map(acciones => acciones.reduce(reducir, estadoInicial()))
const arbConSeleccion = arbEstado.filter(e => e.seleccion.length === 1)
const opciones = { numRuns: 100 }

describe('Ronda de parejas', () => {
  // Feature: plataforma, Property 1: Dos tarjetas con la misma figura forman una pareja.
  it('reconoce una pareja y avisa si se completó la ronda', () => {
    fc.assert(fc.property(arbConSeleccion, estado => {
      const primera = estado.tarjetas[estado.seleccion[0]]
      const otra = estado.tarjetas.find(t => t.id !== primera.id && t.figura === primera.figura)!
      const resultado = elegir(estado, otra.id)
      expect(resultado.resueltas).toEqual([...estado.resueltas, primera.figura])
      expect(resultado.seleccion).toEqual([])
      expect(resultado.pista).toBeNull()
      expect(resultado.mensaje).toEqual(estado.resueltas.length === 1
        ? { tipo: 'rondaCompleta' }
        : { tipo: 'parejaEncontrada', figura: primera.figura, faltan: 1 })
    }), opciones)
  })

  // Feature: plataforma, Property 2: Un intento fallido limpia la selección y conserva las parejas.
  it('permite reintentar al elegir figuras distintas sin resolver', () => {
    fc.assert(fc.property(arbConSeleccion.filter(e => e.resueltas.length === 0), estado => {
      const primera = estado.tarjetas[estado.seleccion[0]]
      for (const tarjeta of estado.tarjetas.filter(t => t.figura !== primera.figura)) {
        const resultado = elegir(estado, tarjeta.id)
        expect(resultado).toEqual({ ...estado, seleccion: [], pista: null, mensaje: { tipo: 'noCoinciden' } })
      }
    }), opciones)
  })

  // Feature: plataforma, Property 3: Elegir dos veces la misma tarjeta no cuenta como pareja.
  it('anula una selección repetida', () => {
    const libre = arbEstado.filter(e => !estaCompleta(e) && !e.seleccion.length)
    fc.assert(fc.property(libre, estado => {
      for (const t of estado.tarjetas.filter(t => !estado.resueltas.includes(t.figura))) {
        expect(elegir(elegir(estado, t.id), t.id)).toEqual({
          ...estado, pista: null, mensaje: { tipo: 'mismaTarjeta' },
        })
      }
    }), opciones)
  })

  // Feature: plataforma, Property 4: Seleccionar una tarjeta resuelta no cambia la ronda.
  it('conserva selección y pista al pulsar una tarjeta ya resuelta', () => {
    fc.assert(fc.property(arbEstado.filter(e => e.resueltas.length > 0), estado => {
      for (const t of estado.tarjetas.filter(t => estado.resueltas.includes(t.figura))) {
        expect(elegir(estado, t.id)).toEqual({
          ...estado, mensaje: { tipo: 'yaEncontrada', figura: t.figura },
        })
      }
    }), opciones)
  })

  // Feature: plataforma, Property 5: La pista prioriza la selección sin alterar el progreso.
  it('orienta hacia la tarjeta elegida o la primera figura pendiente', () => {
    fc.assert(fc.property(arbEstado, estado => {
      const resultado = pista(estado)
      expect(puedePedirPista(estado)).toBe(!estaCompleta(estado))
      if (estaCompleta(estado)) {
        expect(resultado).toBe(estado)
        return
      }
      const porSeleccion = estado.seleccion.length > 0
      const pendiente = estado.tarjetas.find(t => !estado.resueltas.includes(t.figura))!
      const figura = porSeleccion ? estado.tarjetas[estado.seleccion[0]].figura : pendiente.figura
      expect(resultado).toEqual({ ...estado, pista: figura, mensaje: { tipo: 'pista', figura, porSeleccion } })
      expect(pista(resultado)).toEqual(resultado)
    }), opciones)
  })

  // Feature: plataforma, Property 6: Invariantes de la ronda en cualquier secuencia de acciones.
  it('mantiene una selección válida y solo pierde parejas al reiniciar', () => {
    fc.assert(fc.property(arbSecuencia, acciones => {
      let estado = estadoInicial()
      for (const accion of acciones) {
        const anterior = estado
        estado = reducir(anterior, accion)
        expect(estado.seleccion.length).toBeLessThanOrEqual(1)
        for (const id of estado.seleccion) {
          expect(estado.resueltas).not.toContain(estado.tarjetas[id].figura)
        }
        expect(new Set(estado.resueltas).size).toBe(estado.resueltas.length)
        if (accion.tipo !== 'reiniciar') {
          for (const figura of anterior.resueltas) expect(estado.resueltas).toContain(figura)
        }
        expect(estaCompleta(estado)).toBe(
          estado.resueltas.includes('circulo') && estado.resueltas.includes('triangulo'),
        )
        if (!estaCompleta(anterior) && estaCompleta(estado)) {
          expect(estado.mensaje.tipo).toBe('rondaCompleta')
        }
        expect(textoMensaje(estado.mensaje).length).toBeGreaterThan(0)
      }
    }), opciones)
  })

  // Feature: plataforma, Property 7: Reiniciar devuelve la ronda al principio.
  it('reinicia todas las tarjetas y borra la pista', () => {
    fc.assert(fc.property(arbEstado, estado => {
      expect(reducir(estado, { tipo: 'reiniciar' })).toEqual(estadoInicial())
    }), opciones)
  })

  // Feature: plataforma, Property 8: El nombre accesible indica figura, posición y estado.
  it('anuncia cada tarjeta con su estado', () => {
    const posiciones = ['primera', 'segunda', 'tercera', 'cuarta']
    fc.assert(fc.property(arbEstado, estado => {
      for (const { id, figura } of estado.tarjetas) {
        const nombre = nombreAccesible(estado, id)
        expect(nombre).toContain(figura === 'circulo' ? 'Círculo' : 'Triángulo')
        expect(nombre).toContain(posiciones[id] + ' tarjeta')
        expect(nombre.includes('seleccionada')).toBe(estado.seleccion.includes(id))
        expect(nombre.includes('pareja encontrada')).toBe(estado.resueltas.includes(figura))
      }
    }), opciones)
  })

  it('ignora identificadores inexistentes sin alterar el intento', () => {
    const estado = pista(elegir(estadoInicial(), 1))
    expect(elegir(estado, -1)).toBe(estado)
    expect(elegir(estado, 4)).toBe(estado)
  })

  it('permite pedir una pista en mitad de la última pareja', () => {
    const ronda = [0, 2, 1].reduce(elegir, estadoInicial())
    const guiada = pista(ronda)
    const despues = elegir(guiada, 0)
    expect(despues.seleccion).toEqual([1])
    expect(despues.pista).toBe('triangulo')
    const completa = elegir(despues, 3)
    expect(textoMensaje(completa.mensaje)).toBe('¡Encontraste las dos parejas!')
    expect(pista(completa)).toBe(completa)
  })
})
