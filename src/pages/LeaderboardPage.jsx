import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function LeaderboardPage() {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/leaderboard')
      .then(res => res.json())
      .then(data => {
        setPlayers(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="quiz-center"><div className="spinner"></div></div>;

  return (
    <div className="resultats-page" style={{ minHeight: '100vh', padding: '2rem' }}>
      <div className="resultats-container">
        <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>🏆 Classement général</h2>
        {players.length === 0 ? (
          <p>Aucun score enregistré pour le moment.</p>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {players.map((p, idx) => (
              <li key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 1rem', borderBottom: '1px solid #e2e8f0' }}>
                <span><strong>{idx+1}.</strong> {p.pseudo}</span>
                <span style={{ fontWeight: 'bold', color: '#6366F1' }}>{p.bestScore} pts</span>
              </li>
            ))}
          </ul>
        )}
        <div style={{ marginTop: '2rem', textAlign: 'center' }}>
          <Link to="/" className="btn-secondary">← Retour à l’accueil</Link>
        </div>
      </div>
    </div>
  );
}

export default LeaderboardPage;