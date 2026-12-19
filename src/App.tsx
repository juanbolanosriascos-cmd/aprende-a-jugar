import { Component, type ReactNode } from 'react'
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { RondaProvider } from './contexto/RondaContext'
import { BotonAccion, Cabecera } from './componentes/Controles'
import { Portada } from './componentes/Portada'
import { PantallaJuego } from './componentes/PantallaJuego'

class ErrorBoundary extends Component<{ children: ReactNode }> {
  state = { error: false }
  static getDerivedStateFromError() { return { error: true } }

  render() {
    if (!this.state.error) return this.props.children
    return <main className="m-auto p-6 text-center">
      <h1 className="mb-6 text-3xl">Algo salió mal</h1>
      <BotonAccion icono="casa" onClick={() => {
        window.location.hash = '#/'
        this.setState({ error: false })
      }}>Volver al inicio</BotonAccion>
    </main>
  }
}

export default function App() {
  return <ErrorBoundary>
    <HashRouter>
      <Cabecera />
      <RondaProvider>
        <Routes>
          <Route path="/" element={<Portada />} />
          <Route path="/parejas" element={<PantallaJuego />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </RondaProvider>
    </HashRouter>
  </ErrorBoundary>
}
