import { createContext, useContext, useReducer, type Dispatch, type ReactNode } from 'react'
import { estadoInicial, reducir, type Accion, type EstadoRonda } from '../logica/ronda'

interface ValorRonda {
  estado: EstadoRonda
  enviar: Dispatch<Accion>
}

const RondaContext = createContext<ValorRonda | null>(null)

export function RondaProvider({ children }: { children: ReactNode }) {
  const [estado, enviar] = useReducer(reducir, undefined, estadoInicial)
  return (
    <RondaContext.Provider value={{ estado, enviar }}>
      {children}
    </RondaContext.Provider>
  )
}

export function useRonda(): ValorRonda {
  const ronda = useContext(RondaContext)
  if (!ronda) throw new Error('useRonda requiere un RondaProvider')
  return ronda
}
