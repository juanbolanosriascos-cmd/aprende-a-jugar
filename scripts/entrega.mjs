// Crea una copia autónoma de la compilación para abrirla sin servidor ni conexión.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const leer = ruta => readFileSync(ruta, 'utf8')
const incrustar = (ruta, tipo) => 'data:' + tipo + ';base64,' + readFileSync(ruta).toString('base64')
const logo = incrustar('dist/figuras.svg', 'image/svg+xml')
const fuentes = ['fredoka', 'nunito'].map(nombre =>
  leer('node_modules/@fontsource-variable/' + nombre + '/LICENSE'))
const licencias = [leer('dist/licencias.md'), ...fuentes].join('\n\n')
const html = leer('dist/index.html')
  .replace(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/, (_, ruta) => {
    const css = leer('dist/' + ruta).replace(/url\(["']?\.\/([\w.-]+\.woff2)["']?\)/g,
      (_, nombre) => 'url(' + incrustar('dist/assets/' + nombre, 'font/woff2') + ')')
    return '<style>' + css + '</style>'
  })
  .replace(/<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>/, (_, ruta) =>
    '<script type="module">' + leer('dist/' + ruta).replace(/<\/script/gi, '<\\/script') + '</script>')
  .replaceAll('./figuras.svg', logo)
  .replace('</body>', () => '<!--\n' + licencias.replaceAll('-->', '--&gt;') + '\n-->\n</body>')

if (!html.includes('<style>') || !html.includes('data:font/woff2') || html.includes('./assets/')) {
  throw new Error('La compilación contiene recursos externos. Revisa el formato de dist/index.html.')
}
mkdirSync('entrega', { recursive: true })
writeFileSync('entrega/Aprende-a-Jugar.html', html)
console.log('Listo para abrir sin conexión en entrega/Aprende-a-Jugar.html')
