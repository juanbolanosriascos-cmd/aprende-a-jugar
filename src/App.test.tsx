import '@testing-library/jest-dom/vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'
import html from '../index.html?raw'
import App from './App'

const boton = (name: string | RegExp) => screen.getByRole('button', { name })
const titulo = () => screen.getByRole('heading', { level: 1, name: /encuentra la pareja/i })
const tarjetas = () => screen.getAllByRole('button', { name: /tarjeta/i })

function abrir(ruta = '#/') {
  window.history.replaceState(null, '', ruta)
  const usuario = userEvent.setup()
  render(<App />)
  return usuario
}

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  window.history.replaceState(null, '', '/')
})

it('presenta una sola actividad y permite repetir su ejemplo sin salir de la portada', async () => {
  const usuario = abrir()
  expect(titulo()).toHaveFocus()
  expect(document.body).toHaveTextContent(/aprende\s*a\s*jugar/i)
  expect(document.body).toHaveTextContent(/iguales|misma forma/i)
  expect(boton('Jugar')).toBeEnabled()
  expect(document.querySelector('form, iframe, input')).toBeNull()
  expect(document.body).not.toHaveTextContent(/iniciar sesión|registrarse|publicidad|anuncio/i)

  const ejemplo = () => screen.getByRole('img', { name: /dos círculos iguales/i })
  for (let vez = 0; vez < 2; vez++) {
    const anterior = ejemplo()
    await usuario.click(boton('Ver ejemplo otra vez'))
    expect(ejemplo()).not.toBe(anterior)
    expect(window.location.hash).toBe('#/')
  }
})

it.each(['{Enter}', '[Space]'])('navega con %s y conserva la ronda solo en memoria', async (tecla) => {
  const escritura = vi.spyOn(Storage.prototype, 'setItem')
  const usuario = abrir()
  boton('Jugar').focus()
  await usuario.keyboard(tecla)
  await screen.findByRole('status')
  expect(window.location.hash).toBe('#/parejas')
  expect(titulo()).toHaveFocus()
  expect(tarjetas()).toHaveLength(4)
  expect(document.body).toHaveTextContent(/iguales|misma forma/i)
  expect(screen.getAllByRole('button', { name: /círculo/i })).toHaveLength(2)
  expect(screen.getAllByRole('button', { name: /triángulo/i })).toHaveLength(2)
  expect(boton('Reiniciar')).toBeEnabled()
  expect(boton('Pista')).toBeEnabled()

  await usuario.click(boton(/primera tarjeta/i))
  await usuario.click(boton(/tercera tarjeta/i))
  await usuario.click(boton(/segunda tarjeta/i))
  boton('Volver al inicio').focus()
  await usuario.keyboard(tecla)
  const jugar = await screen.findByRole('button', { name: 'Jugar' })
  expect(titulo()).toHaveFocus()
  await usuario.click(jugar)
  await screen.findByRole('status')
  expect(boton(/segunda tarjeta/i)).toHaveAccessibleName(/Triángulo, seleccionada, segunda tarjeta/i)
  expect(screen.getAllByRole('button', { name: /pareja encontrada/i })).toHaveLength(2)
  expect(escritura).not.toHaveBeenCalled()
  expect(localStorage.length).toBe(0)
  expect(sessionStorage.length).toBe(0)
})

it('orienta hacia la figura elegida, anuncia el resultado y devuelve el foco al volver a jugar', async () => {
  const usuario = abrir('#/parejas')
  const estado = screen.getByRole('status')
  expect(estado).toHaveAttribute('aria-live', 'polite')
  boton(/segunda tarjeta/i).focus()
  await usuario.keyboard('{Enter}')
  expect(boton(/segunda tarjeta/i)).toHaveFocus()
  await usuario.click(boton('Pista'))
  expect(boton('Pista')).toHaveFocus()
  expect(estado).toHaveTextContent(/triángulo/i)
  expect(boton(/segunda tarjeta/i)).toHaveAccessibleName(/seleccionada/i)
  expect(boton(/cuarta tarjeta/i)).toHaveTextContent(/pista/i)
  expect(boton(/segunda tarjeta/i)).toHaveTextContent('Triángulo Seleccionada Pista')
  expect(boton(/primera tarjeta/i)).not.toHaveTextContent(/pista/i)

  boton(/cuarta tarjeta/i).focus()
  await usuario.keyboard('[Space]')
  expect(estado).toHaveTextContent(/triángulo/i)
  await usuario.click(boton(/primera tarjeta/i))
  await usuario.click(boton(/tercera tarjeta/i))
  expect(screen.getByRole('status')).toBe(estado)
  expect(estado).toHaveTextContent(/(dos|2) parejas/i)
  expect(boton('Pista')).toBeDisabled()
  expect(boton('Volver al inicio')).toBeEnabled()
  expect(document.body).not.toHaveTextContent(/puntuación|puntaje|puntos|clasificación/i)
  expect(boton('Volver a jugar')).toHaveFocus()

  await usuario.keyboard('{Enter}')
  expect(boton(/primera tarjeta/i)).toHaveFocus()
  expect(screen.queryByRole('button', { name: /pareja encontrada|seleccionada/i })).toBeNull()
  expect(boton('Pista')).toBeEnabled()
})

it('mantiene el foco en el título al regresar a una ronda ya terminada', async () => {
  const usuario = abrir('#/parejas')
  for (const figura of [/círculo/i, /triángulo/i]) {
    for (const tarjeta of screen.getAllByRole('button', { name: figura })) {
      await usuario.click(tarjeta)
    }
  }
  expect(boton('Volver a jugar')).toHaveFocus()
  await usuario.click(boton('Volver al inicio'))
  await usuario.click(await screen.findByRole('button', { name: 'Jugar' }))
  await screen.findByRole('button', { name: 'Volver a jugar' })
  expect(titulo()).toHaveFocus()
})

it('declara el español en el HTML de entrada', () => {
  const pagina = new DOMParser().parseFromString(html, 'text/html')
  expect(pagina.documentElement.lang).toBe('es')
})

it('pasa la auditoría de axe en portada, durante una ronda y al terminar', async () => {
  const usuario = abrir()
  async function auditar(pantalla: string) {
    // jsdom no renderiza los colores. El contraste se comprueba en el navegador.
    const resultado = await axe(document.body, { rules: { 'color-contrast': { enabled: false } } })
    expect(resultado.violations, pantalla).toEqual([])
  }

  await auditar('Portada')
  await usuario.click(boton('Jugar'))
  await screen.findByRole('status')
  await usuario.click(boton(/primera tarjeta/i))
  await auditar('Ronda en curso')
  await usuario.click(boton(/tercera tarjeta/i))
  await usuario.click(boton(/segunda tarjeta/i))
  await usuario.click(boton(/cuarta tarjeta/i))
  expect(boton('Volver a jugar')).toBeEnabled()
  await auditar('Ronda completa')
})
