import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUser } from '../context/UserContext'

const CATEGORIES = [
  { icon: '🏎️', label: 'Formule 1', desc: '3 questions' },
  { icon: '🏍️', label: 'MotoGP', desc: '3 questions' },
  { icon: '🏀', label: 'NBA', desc: '2 questions' },
  { icon: '🎌', label: 'Manga / Anime', desc: '2 questions' },
]

function AccueilPage() {
  const [inputPseudo, setInputPseudo] = useState('')
  const [erreur, setErreur] = useState('')
  const { setPseudo, meilleurScore } = useUser()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()

    const pseudo = inputPseudo.trim()
    if (!pseudo) {
      setErreur('Veuillez saisir un pseudonyme pour continuer.')
      return
    }
    if (pseudo.length < 2) {
      setErreur('Le pseudo doit contenir au moins 2 caractères.')
      return
    }

    setPseudo(pseudo)
    navigate('/quiz')
  }

  return (
    <div className="accueil-page">
      <div className="accueil-card">
        <div className="accueil-header">
          <div className="accueil-logo">⚡</div>
          <h1 className="accueil-title">PolyQuiz</h1>
          <p className="accueil-subtitle">
            Testez vos connaissances en sports mécaniques, NBA et culture japonaise
          </p>
        </div>

        <div className="categories-grid">
          {CATEGORIES.map((cat) => (
            <div key={cat.label} className="categorie-chip">
              <span className="cat-icon">{cat.icon}</span>
              <div>
                <div className="cat-label">{cat.label}</div>
                <div className="cat-desc">{cat.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {meilleurScore > 0 && (
          <div className="meilleur-score-banner">
            🏆 Votre meilleur score : <strong>{meilleurScore} / 10</strong>
          </div>
        )}

        <form onSubmit={handleSubmit} className="accueil-form" noValidate>
          <div className="form-group">
            <label htmlFor="pseudo-input">Votre pseudonyme</label>
            <input
              id="pseudo-input"
              type="text"
              value={inputPseudo}
              onChange={(e) => {
                setInputPseudo(e.target.value)
                setErreur('')
              }}
              placeholder="Ex : MangaKing47"
              maxLength={20}
              autoFocus
              autoComplete="off"
            />
            {erreur && <span className="form-error">{erreur}</span>}
          </div>

          <button type="submit" className="btn-start" disabled={!inputPseudo.trim()}>
            Commencer le Quiz →
          </button>
        </form>

        <div className="quiz-infos">
          <span>📋 10 questions</span>
          <span>⏱️ 60 secondes</span>
          <span>🎯 Réponse unique</span>
        </div>
      </div>
    </div>
  )
}

export default AccueilPage
