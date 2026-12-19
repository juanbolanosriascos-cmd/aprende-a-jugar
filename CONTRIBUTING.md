# Trabajar juntos en GitHub

Cada persona trabaja en su propia rama. Un **commit** guarda un cambio local, **push** lo publica en GitHub y una **pull request** (PR) pide al compañero que lo revise antes de integrarlo en `main`. Después del primer commit, reserven `main` para los cambios aprobados.

## 1. Abrir la rama personal

Si todavía no tienen el repositorio, abran una terminal en la carpeta donde guardan sus proyectos y ejecuten una vez lo siguiente.

```powershell
git clone https://github.com/juanbolanosriascos-cmd/aprende-a-jugar.git
Set-Location aprende-a-jugar
```

Si ya lo clonaron, abran esa carpeta en Kiro y usen su terminal. Si el clon se hizo cuando el repositorio estaba vacío, `git fetch origin` traerá las ramas. Cada uno ejecuta **solo su bloque**. Si `git status` muestra trabajo sin guardar, revísenlo antes de cambiar de rama.

**Juan**

```powershell
git status
git fetch origin
git switch juanbolanosriascos-cmd
git branch -vv
```

**Jorge**

```powershell
git status
git fetch origin
git switch jorgealejolopezzuluaga-sudo
git branch -vv
```

El asterisco debe estar junto al usuario correcto y entre corchetes debe aparecer su rama de `origin` (GitHub). Las ramas ya existen en el remoto. Si el equipo aún no tiene una copia local, `git switch` la crea a partir de la rama remota del mismo nombre.

## 2. Elegir el primer cambio

Anoten cada tarea en [Issues](https://github.com/juanbolanosriascos-cmd/aprende-a-jugar/issues), con responsable, resultado esperado y una prueba. Por ejemplo, «Al seleccionar dos tarjetas distintas se puede volver a intentar». Si usan las ramas personales de forma continua, mantengan **un solo PR abierto por persona**. Los siguientes commits a la misma rama también entran en el PR.

Para empezar, usen los [prompts de Kiro](docs/prompts-kiro.md) para escribir sus dos planes. Cada uno edita su propia spec. Acuerden por adelantado quién tocará los archivos compartidos.

## 3. Guardar y publicar

Comprueben primero que están en su rama y lean los archivos nuevos en Kiro. `git diff` por sí solo no muestra archivos nuevos sin seguimiento.

```powershell
git status -uall
git diff
```

**Juan** prepara el primer PR de la portada.

```powershell
git add -- .kiro/specs/inicio/
git diff --cached
git commit -m "Define los requisitos y tareas de la portada"
git push
```

**Jorge** prepara el primer PR del juego.

```powershell
git add -- .kiro/specs/parejas/
git diff --cached
git commit -m "Define la ronda de parejas y sus pruebas"
git push
```

Revisen cada comando antes de pasar al siguiente. Si la terminal muestra `(END)` al leer las diferencias, pulsen `q` para volver. Si hay archivos ajenos al cambio, antes del commit usen `git restore --staged -- ruta-del-archivo` para retirarlos de la selección y conservar la copia de trabajo. En los cambios siguientes sustituyan las rutas y el mensaje por los de la tarea.

## 4. Revisar y fusionar

1. Tras publicar un cambio, abran la comparación de [Juan → main](https://github.com/juanbolanosriascos-cmd/aprende-a-jugar/compare/main...juanbolanosriascos-cmd?expand=1) o [Jorge → main](https://github.com/juanbolanosriascos-cmd/aprende-a-jugar/compare/main...jorgealejolopezzuluaga-sudo?expand=1). También pueden usar **Pull requests → New pull request**. Comprueben que **base** sea `main` y **compare** sea la rama del autor. Si no hay diferencias, todavía no hay nada que integrar.
2. El autor completa el título y la plantilla con las pruebas realizadas, elige al compañero en **Reviewers** y confirma con **Create pull request**. Si corresponde, añade `Closes #12` usando el número real del issue.
3. El compañero abre **Files changed**. Si es una spec, comprueba que los ejemplos sean claros y las rutas coincidan. Si hay código, prueba el cambio siguiendo los pasos del PR. Para probar la rama de Jorge desde la copia de Juan se puede usar este bloque con el directorio de trabajo limpio. Para el caso opuesto, cambien el usuario.

   ```powershell
   git fetch origin
   git switch --detach origin/jorgealejolopezzuluaga-sudo
   ```

   Prueben la versión del compañero sin editar archivos. Cuando terminen, ejecuten `git switch -` para volver a su propia rama.

4. En **Review changes**, el compañero elige **Approve** o **Request changes** y envía la revisión. Si pide ajustes, el autor los corrige, hace commit y push en la misma rama y vuelve a pedir revisión.
5. Con una aprobación, elijan **Create a merge commit → Merge pull request → Confirm merge**. Conserven la rama personal. Este método mantiene los commits originales en `main` y facilita reutilizar la rama. Para este flujo eviten **Squash and merge**, **Rebase and merge** y **Delete branch**.

## 5. Traer lo aprobado antes de seguir

Después de cada fusión, guarden cualquier trabajo pendiente en un commit en su rama. Comprueben con `git status` que están **en su rama personal** y que el directorio está limpio. Ejecuten los comandos de uno en uno. Si alguno falla, deténganse antes del siguiente.

```powershell
git fetch origin
git merge --ff-only "@{upstream}"
git merge --no-edit origin/main
git push
```

El primer `merge` trae cambios de la propia rama remota. Copien `"@{upstream}"` con las comillas en PowerShell. El segundo incorpora a su rama lo aprobado en GitHub. Si tienen un PR abierto con cambios propios, vuelvan a probarlo y avisen al revisor.

Para consultar la versión estable en su equipo, pueden ejecutar por separado `git switch main` y `git pull --ff-only origin main`. Vuelvan a su rama personal antes de editar.

**Si hay un conflicto al incorporar `origin/main`**, ejecuten `git status`. Abran los archivos indicados, acuerden qué contenido conservar y quiten las marcas `<<<<<<<`, `=======` y `>>>>>>>`. Prueben el resultado, preparen cada archivo con `git add -- ruta-del-archivo`, completen la fusión con `git commit` y publiquen con `git push`. Si necesitan volver al punto de partida durante esa fusión, usen `git merge --abort`. Si falla un paso con `--ff-only`, revisen juntos el historial con `git log --oneline --graph --all -12` antes de continuar. Eviten los envíos forzados.

## 6. Proteger main en GitHub

El administrador puede abrir [Settings → Branches](https://github.com/juanbolanosriascos-cmd/aprende-a-jugar/settings/branches) y elegir **Add classic branch protection rule**.

- Usen `main` como patrón. Activen **Require a pull request before merging** y **Require approvals** con **1** aprobación. El autor no puede aprobar su propio PR.
- Para aplicar la regla también al administrador, activen **Do not allow bypassing the above settings**. Dejen desactivados los envíos forzados, el borrado de `main` y el requisito de historial lineal, que impediría los commits de fusión.
- En **Settings → General → Pull Requests**, comprueben que están permitidos los commits de fusión y que el borrado automático de ramas está desactivado.

En GitHub Free, la protección de ramas está disponible en repositorios públicos. Si el plan del repositorio privado no la incluye, mantengan el acuerdo de revisión manual sin cambiar la visibilidad del proyecto.

Consulten las guías de GitHub sobre [protección de ramas](https://docs.github.com/es/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/managing-a-branch-protection-rule), [creación de PR](https://docs.github.com/es/pull-requests/how-tos/create-pull-requests/creating-a-pull-request), [aprobaciones](https://docs.github.com/es/pull-requests/how-tos/review-pull-requests/approving-a-pull-request-with-required-reviews) y [métodos de fusión](https://docs.github.com/es/pull-requests/reference/pull-request-merges).
