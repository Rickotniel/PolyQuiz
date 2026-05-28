import { createContext, useState, useContext } from 'react'

export const UserContext = createContext(null)

export function UserProvider({ children }) {
  const [pseudo, setPseudo] = useState(null)
  const [meilleurScore, setMeilleurScore] = useState(0)

  return (
    <UserContext.Provider
      value={{ pseudo, setPseudo, meilleurScore, setMeilleurScore }}
    >
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)

  if (context === null) {
    throw new Error('useUser() doit être utilisé à l\'intérieur de <UserProvider>.')
  }

  return context
}
