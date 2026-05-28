import { createContext, useState, useContext } from 'react'

export const UserContext = createContext(null)

export function UserProvider({ children }) {
  const [pseudo, setPseudo] = useState(null)
  const [meilleurScore, setMeilleurScore] = useState(0)

  const value = {
    pseudo,
    setPseudo,
    meilleurScore,
    setMeilleurScore,
  }

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)

  if (context === null) {
    throw new Error(
      'useUser() doit être utilisé à l\'intérieur de <UserProvider>. ' +
      'Vérifiez que <UserProvider> encapsule bien votre application dans main.jsx.'
    )
  }

  return context
}
