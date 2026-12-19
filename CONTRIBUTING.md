# Cómo contribuir a Aprende a Jugar

Actualmente hay un desarrollador activo. Trabaja en tu rama personal y usa una **pull request** (PR) para integrar cambios en `main`. Evita los commits y los envíos directos a `main`.

## 1. Abre tu rama en Kiro

Abre la carpeta del repositorio y ejecuta `git status` en la terminal. Si tienes cambios pendientes, revísalos antes de cambiar de rama. Con el directorio limpio, Juan puede ejecutar lo siguiente. Jorge debe sustituir el nombre por `jorgealejolopezzuluaga-sudo`.

```powershell
git fetch origin
git switch juanbolanosriascos-cmd
git branch -vv
```

Comprueba que el asterisco marca tu rama y que entre corchetes aparece `origin/` seguido de tu usuario. Ejecuta `npm ci` en la primera instalación o si cambió `package-lock.json`. Con `npm run dev` puedes abrir el juego en la dirección que imprime Vite. Si PowerShell bloquea `npm.ps1`, usa `npm.cmd`.

## 2. Haz y prueba un cambio pequeño

Elige una tarea de la [spec compartida](.kiro/specs/plataforma/tasks.md) o describe una mejora en [Issues](https://github.com/juanbolanosriascos-cmd/aprende-a-jugar/issues). Usa los [prompts de Kiro](docs/prompts-kiro.md) para planearla, implementarla y revisarla. Si participan dos personas, acuerden primero quién modifica cada archivo compartido.

```powershell
npm run test
npm run build
```

Si cambiaste la interacción, ejecuta también `npm run test:e2e` con los navegadores de Playwright instalados. Comprueba con el teclado que puedes entrar, equivocarte, pedir una pista, completar la ronda y volver a la portada.

## 3. Publica y revisa la PR

Revisa `git status -uall` y `git diff`. Abre también los archivos nuevos en Kiro. Este ejemplo sirve para un cambio en los mensajes y sus pruebas. Adapta las rutas y el texto a tu tarea. Ejecuta cada línea por separado y detente si falla.

```powershell
git add -- src/logica/mensajes.ts src/App.test.tsx
git diff --cached
git commit -m "Aclara la pista al elegir una tarjeta"
git push
```

1. Abre la comparación de [Juan](https://github.com/juanbolanosriascos-cmd/aprende-a-jugar/compare/main...juanbolanosriascos-cmd?expand=1) o [Jorge](https://github.com/juanbolanosriascos-cmd/aprende-a-jugar/compare/main...jorgealejolopezzuluaga-sudo?expand=1). Verifica que **base** sea `main` y **compare** sea tu rama. Completa la [plantilla](.github/pull_request_template.md) con los pasos y resultados reales.
2. Si tu compañero está disponible, solicítale una revisión en **Reviewers**. Puede probar el cambio y usar **Files changed → Review changes** para aprobarlo o pedir ajustes. Los commits que subas a la misma rama actualizan esa PR. Mantén una sola PR abierta por rama.
3. Si trabajas solo, revisa el cambio completo en **Files changed**. Si la protección de `main` exige una aprobación, espera al compañero. El autor no puede aprobar su propia PR.
4. Cuando las comprobaciones y revisiones requeridas estén listas, usa **Create a merge commit** y conserva la rama personal para reutilizarla.

## 4. Incorpora lo aprobado a tu rama

Con el directorio limpio, comprueba con `git status` que sigues en tu rama personal. Después de la fusión, ejecuta estas líneas de una en una.

```powershell
git fetch origin
git merge --ff-only "@{upstream}"
git merge --no-edit origin/main
git push
```

El primer `merge` actualiza tu rama desde su copia en GitHub. El segundo incorpora la versión aprobada de `main`. Si surge un conflicto, detente y revisa `git status`. Puedes cancelar una fusión en curso con `git merge --abort`. Evita los envíos forzados.
