import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';

const CATEGORIES = [
  {  label: 'Formule 1', desc: '2 questions' },
  {  label: 'MotoGP', desc: '2 questions' },
  {  label: 'NBA', desc: '2 questions' },
  {  label: 'Manga / Anime', desc: '4 questions' },
];

function AccueilPage() {
  const [inputPseudo, setInputPseudo] = useState('');
  const [erreur, setErreur] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { setPseudo, setMeilleurScore, meilleurScore } = useUser();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const pseudo = inputPseudo.trim();
    if (!pseudo) {
      setErreur('Veuillez saisir un pseudonyme pour continuer.');
      return;
    }
    if (pseudo.length < 2) {
      setErreur('Le pseudo doit contenir au moins 2 caractères.');
      return;
    }

    setIsLoading(true);
    setErreur('');

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pseudo }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Erreur de connexion');
      }

      // Stocker le token JWT
      localStorage.setItem('token', data.token);

      // Mettre à jour le contexte utilisateur
      setPseudo(data.user.pseudo);
      setMeilleurScore(data.user.bestScore);

      // Rediriger vers le quiz
      navigate('/quiz');
    } catch (err) {
      setErreur(err.message);
    } finally {
      setIsLoading(false);
    }
  };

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
          {CATEGORIES.map(cat => (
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
                setInputPseudo(e.target.value);
                setErreur('');
              }}
              placeholder="Ex : MangaKing47"
              maxLength={20}
              autoFocus
              autoComplete="off"
              disabled={isLoading}
            />
            {erreur && <span className="form-error">{erreur}</span>}
          </div>

          <button type="submit" className="btn-start" disabled={isLoading || !inputPseudo.trim()}>
            {isLoading ? 'Connexion...' : 'Commencer le Quiz →'}
          </button>
        </form>

        <div className="quiz-infos">
          <span>📋 10 questions</span>
          <span>⏱️ 60 secondes</span>
          <span>🎯 Réponse unique</span>
        </div>

        <div style={{ textAlign: 'center', marginTop: '1rem' }}>
          <a href="/leaderboard" className="btn-secondary" style={{ fontSize: '12px' }}>
            🏆 Voir le classement
          </a>
        </div>
      </div>
    </div>
  );
}

export default AccueilPage;