import { expect, test, type Locator, type Page } from '@playwright/test'

function controles(page: Page) {
  const boton = (name: string | RegExp) => page.getByRole('button', { name, exact: true })
  return {
    titulo: page.getByRole('heading', { level: 1 }),
    ejemplo: boton('Ver ejemplo otra vez'),
    jugar: boton('Jugar'),
    primera: boton(/^Círculo, .*primera tarjeta$/i),
    segunda: boton(/^Triángulo, .*segunda tarjeta$/i),
    tercera: boton(/^Círculo, .*tercera tarjeta$/i),
    cuarta: boton(/^Triángulo, .*cuarta tarjeta$/i),
    libres: boton(/^(Círculo|Triángulo), (primera|segunda|tercera|cuarta) tarjeta$/i),
    resueltas: boton(/pareja encontrada/i),
    pista: boton('Pista'),
    reiniciar: boton('Reiniciar'),
    repetir: boton('Volver a jugar'),
    inicio: boton('Volver al inicio'),
  }
}

// Recorrer los controles de verdad, sin enfocar directamente el destino.
async function tabular(page: Page, destino: Locator, atras: boolean) {
  await expect(destino).toBeVisible()
  const limite = await page.getByRole('button').count()
  for (let i = 0; i <= limite; i++) {
    if (await destino.evaluate(elemento => elemento === document.activeElement)) return
    await page.keyboard.press(atras ? 'Shift+Tab' : 'Tab')
  }
  await expect(destino).toBeFocused()
}

async function comprobarMedidas(page: Page) {
  const botones = await page.getByRole('button').all()
  const cajas = await Promise.all(botones.map(async boton => {
    const caja = await boton.boundingBox()
    if (!caja) throw new Error('El botón no tiene un área visible')
    expect(caja.width).toBeGreaterThanOrEqual(44)
    expect(caja.height).toBeGreaterThanOrEqual(44)
    return caja
  }))
  for (const [i, a] of cajas.entries()) {
    for (const b of cajas.slice(i + 1)) {
      const dx = Math.max(0, a.x - b.x - b.width, b.x - a.x - a.width)
      const dy = Math.max(0, a.y - b.y - b.height, b.y - a.y - a.height)
      expect(Math.hypot(dx, dy), 'Separación entre botones en px').toBeGreaterThanOrEqual(8)
    }
  }
}

for (const modo of ['Enter', 'Space', 'tacto'] as const) {
  test.describe(modo, () => {
    test.use(modo === 'tacto' ? { hasTouch: true, viewport: { width: 375, height: 700 } } : {})

    test('permite equivocarse, pedir ayuda, retomar, completar y reiniciar', async ({ page }) => {
      const ui = controles(page)
      async function activar(boton: Locator, atras = false) {
        if (modo === 'tacto') return boton.tap()
        await tabular(page, boton, atras)
        await page.keyboard.press(modo)
      }

      await page.goto('/')
      await expect(ui.titulo).toBeFocused()
      await comprobarMedidas(page)
      await activar(ui.ejemplo)
      await activar(ui.jugar)
      await expect(page).toHaveURL(/#\/parejas$/)
      await expect(ui.titulo).toBeFocused()
      await expect(ui.libres).toHaveCount(4)
      await comprobarMedidas(page)

      await activar(ui.primera)
      await expect(ui.primera).toHaveAccessibleName(/seleccionada/i)
      await activar(ui.segunda)
      await expect(ui.libres).toHaveCount(4)
      await expect(page.getByRole('status')).toHaveText(/\S/)
      if (modo !== 'tacto') {
        for (const siguiente of [ui.tercera, ui.cuarta, ui.pista]) {
          await page.keyboard.press('Tab')
          await expect(siguiente).toBeFocused()
        }
      }
      await activar(ui.pista)
      await expect(ui.primera).toContainText(/pista/i)
      await expect(ui.tercera).toContainText(/pista/i)
      await expect(ui.resueltas).toHaveCount(0)

      await activar(ui.primera, true)
      await activar(ui.tercera)
      await expect(ui.resueltas).toHaveCount(2)
      await activar(ui.segunda, true)
      await expect(ui.segunda).toHaveAccessibleName(/seleccionada/i)
      await activar(ui.inicio)
      await expect(ui.jugar).toBeVisible()
      await expect(ui.titulo).toBeFocused()
      await activar(ui.jugar)
      await expect(ui.resueltas).toHaveCount(2)
      await expect(ui.segunda).toHaveAccessibleName(/seleccionada/i)
      await activar(ui.cuarta)
      await expect(ui.resueltas).toHaveCount(4)
      await expect(ui.pista).toBeDisabled()
      await expect(ui.repetir).toBeFocused()
      await comprobarMedidas(page)

      await activar(ui.repetir)
      await expect(ui.libres).toHaveCount(4)
      await expect(ui.primera).toBeFocused()
      await activar(ui.primera)
      await activar(ui.reiniciar)
      await expect(ui.libres).toHaveCount(4)
      await activar(ui.inicio)
      await expect(ui.jugar).toBeVisible()
    })
  })
}

async function sinDesbordamiento(page: Page) {
  const anchoExtra = await page.evaluate(() =>
    document.documentElement.scrollWidth - document.documentElement.clientWidth)
  expect(anchoExtra).toBeLessThanOrEqual(0)
}

test('cambia la legibilidad y el movimiento sin perder la selección', async ({ page }) => {
  const ui = controles(page)
  await page.setViewportSize({ width: 320, height: 640 })
  await page.goto('/#/parejas')
  await ui.primera.click()
  const ajustes = page.getByRole('button', { name: 'Ajustes', exact: true })
  await ajustes.click()
  const dialogo = page.getByRole('dialog', { name: 'Ajustes' })
  for (const name of ['Texto más grande', 'Más contraste', 'Reducir movimiento']) {
    const opcion = dialogo.getByRole('switch', { name })
    await opcion.click()
    await expect(opcion).toBeChecked()
  }
  await dialogo.getByRole('button', { name: 'Listo' }).click()
  await expect(dialogo).toBeHidden()
  await expect(ui.primera).toHaveAccessibleName(/seleccionada/i)
  await sinDesbordamiento(page)
  await ui.inicio.click()
  await expect(page.locator('html')).toHaveClass(/quieto/)
  await page.reload()
  await ajustes.click()
  await expect(dialogo.getByRole('switch', { checked: true })).toHaveCount(0)
  await page.keyboard.press('Escape')
  await expect(dialogo).toBeHidden()
})

test('se adapta a 320 px, al giro y a la ampliación del texto al 200 % sin movimiento', async ({ page }) => {
  const ui = controles(page)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 320, height: 640 })
  await page.goto('/')
  await ui.ejemplo.click()
  const ejemplo = page.getByRole('img', { name: /dos círculos iguales/i })
  await expect(ejemplo).toBeVisible()
  const animaciones = await ejemplo.evaluate(elemento =>
    elemento.getAnimations({ subtree: true }).filter(a => a.playState === 'running').length)
  expect(animaciones).toBe(0)
  await sinDesbordamiento(page)
  await ui.jugar.click()
  await ui.primera.click()
  await sinDesbordamiento(page)
  await page.setViewportSize({ width: 640, height: 320 })
  await expect(ui.primera).toHaveAccessibleName(/seleccionada/i)
  for (const boton of [ui.segunda, ui.tercera, ui.cuarta, ui.pista, ui.reiniciar, ui.inicio]) {
    await expect(boton).toBeVisible()
  }
  await sinDesbordamiento(page)

  await page.evaluate(() => { document.documentElement.style.fontSize = '200%' })
  await sinDesbordamiento(page)
  await ui.tercera.click()
  await expect(ui.resueltas).toHaveCount(2)
  await ui.inicio.click()
  await expect(ui.jugar).toBeVisible()
  await sinDesbordamiento(page)
})

test('juega sin almacenamiento ni solicitudes externas y empieza de cero al recargar', async ({ page, context }) => {
  const origenes = new Set<string>()
  context.on('request', solicitud => {
    const url = new URL(solicitud.url())
    if (/^https?:$/.test(url.protocol)) origenes.add(url.origin)
  })
  const ui = controles(page)
  await page.goto('/')
  await ui.jugar.click()
  await ui.primera.click()
  await ui.tercera.click()
  await ui.segunda.click()
  await expect(ui.resueltas).toHaveCount(2)
  await expect(ui.segunda).toHaveAccessibleName(/seleccionada/i)
  expect(await page.evaluate(() => [localStorage.length, sessionStorage.length])).toEqual([0, 0])
  expect(await context.cookies()).toEqual([])
  await expect(page).toHaveURL(/#\/parejas$/)
  await page.reload()
  await expect(ui.libres).toHaveCount(4)
  await expect(ui.pista).toBeEnabled()
  expect([...origenes]).toEqual([new URL(page.url()).origin])
})
