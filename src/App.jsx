import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import AccueilPage from './pages/AccueilPage'
import QuizEngine from './pages/QuizEngine'
import ResultatsPage from './pages/ResultatsPage'
import LeaderboardPage from './pages/LeaderboardPage';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AccueilPage />} />
        <Route
          path="/quiz"
          element={
            <ProtectedRoute>
              <QuizEngine />
            </ProtectedRoute>
          }
        />
        <Route
          path="/resultats"
          element={
            <ProtectedRoute>
              <ResultatsPage />
            </ProtectedRoute>
          }
        />
        
        <Route 
          path="/leaderboard" 
          element={<LeaderboardPage />

          } 
        />
        <Route
          path="*"
          element={
            <div className="not-found">
              <div className="not-found-code">404</div>
              <h2>Page introuvable</h2>
              <p>Cette URL ne correspond à aucune route de l'application.</p>
              <a href="/" className="btn-primary">Retour à l'accueil</a>
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
