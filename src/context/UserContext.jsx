import { createContext, useState, useContext, useEffect } from 'react';

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [pseudo, setPseudo] = useState(null);
  const [meilleurScore, setMeilleurScore] = useState(0);

  // Restaurer la session au chargement
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      fetch('/api/auth/me', {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(res => {
          if (!res.ok) throw new Error('Token invalide');
          return res.json();
        })
        .then(user => {
          setPseudo(user.pseudo);
          setMeilleurScore(user.bestScore);
        })
        .catch(() => {
          localStorage.removeItem('token');
        });
    }
  }, []);

  const logout = () => {
    localStorage.removeItem('token');
    setPseudo(null);
    setMeilleurScore(0);
  };

  const value = { pseudo, setPseudo, meilleurScore, setMeilleurScore, logout };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === null) {
    throw new Error('useUser doit être utilisé dans <UserProvider>');
  }
  return context;
}