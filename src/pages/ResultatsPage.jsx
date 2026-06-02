import { useMemo, useState } from 'react';
import { useLocation, useNavigate, Navigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';

function ResultatsPage() {
  const location = useLocation();
  const resultats = location.state;
  const { meilleurScore, logout } = useUser();
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);

  // Redirection si aucun résultat n'est passé (accès direct)
  if (!resultats) {
    return <Navigate to="/" replace />;
  }

  const { score, total, answers, pseudo } = resultats;

  // Calcul mémoïsé du ratio (ne se recalcule pas lors du changement de thème)
  const ratio = useMemo(() => {
    console.log('🧮 Calcul du ratio (useMemo) — exécuté une seule fois.');
    if (!answers || answers.length === 0) return 0;
    const correctes = answers.filter(a => a.isCorrect).length;
    return parseFloat(((correctes / answers.length) * 100).toFixed(1));
  }, [answers]);

  const handleRejouer = () => {
    navigate('/quiz');
  };

  const handleAccueil = () => {
    logout();        // Supprime le token et vide le contexte utilisateur
    navigate('/');
  };

  const scoreClass =
    ratio >= 80 ? 'score-excellent' :
    ratio >= 60 ? 'score-bien' :
    ratio >= 40 ? 'score-moyen' :
    'score-faible';

  const scoreEmoji =
    ratio >= 80 ? '🏆' :
    ratio >= 60 ? '👍' :
    ratio >= 40 ? '📚' :
    '💪';

  return (
    <div className={`resultats-page ${darkMode ? 'dark' : ''}`}>
      <div className="resultats-container">
        <div className="theme-toggle-row">
          <button
            className="btn-theme"
            onClick={() => setDarkMode(prev => !prev)}
            title="Changer le thème — observe la console : useMemo ne recalcule pas le ratio"
          >
            {darkMode ? '☀️ Mode clair' : '🌙 Mode sombre'}
          </button>
          <span className="theme-hint">→ Le ratio ci-dessous est mémoïsé (useMemo)</span>
        </div>

        <div className={`score-card ${scoreClass}`}>
          <div className="score-emoji">{scoreEmoji}</div>
          <div className="score-display">
            <span className="score-value">{score}</span>
            <span className="score-sep">/</span>
            <span className="score-total">{total}</span>
          </div>
          <div className="score-pseudo">Bravo, {pseudo} !</div>
        </div>

        <div className="ratio-card">
          <div className="ratio-label">
            Ratio de bonnes réponses
            <span className="memo-tag">useMemo</span>
          </div>
          <div className="ratio-bar-wrapper">
            <div className="ratio-bar">
              <div className="ratio-fill" style={{ width: `${ratio}%` }}></div>
            </div>
            <span className="ratio-value">{ratio} %</span>
          </div>
        </div>

        {meilleurScore > 0 && (
          <div className="best-score-row">
            🏆 Meilleur score : <strong>{meilleurScore} / {total}</strong>
            {score >= meilleurScore && score > 0 && (
              <span className="new-record">Nouveau record !</span>
            )}
          </div>
        )}

        <div className="answers-recap">
          <h3>Détail des réponses</h3>
          <ul className="answers-list">
            {answers.map((ans, idx) => (
              <li key={ans.questionId} className={`answer-item ${ans.isCorrect ? 'correct' : 'incorrect'}`}>
                <span className="answer-num">Q{idx + 1}</span>
                <span className="answer-icon">{ans.isCorrect ? '✓' : '✗'}</span>
                <span className="answer-text">{ans.selectedAnswer}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="resultats-actions">
          <button className="btn-secondary" onClick={handleAccueil}>
            ← Changer de joueur
          </button>
          <button className="btn-primary" onClick={handleRejouer}>
            Rejouer ⚡
          </button>
        </div>
      </div>
    </div>
  );
}

export default ResultatsPage;