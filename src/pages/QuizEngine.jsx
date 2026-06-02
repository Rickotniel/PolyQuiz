import { useReducer, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { useUser } from '../context/UserContext';

const etatInitial = {
  status: 'idle',       // 'idle', 'playing', 'finished'
  currentIndex: 0,
  score: 0,
  answers: [],
  timeLeft: 60,
};

function quizReducer(state, action) {
  switch (action.type) {
    case 'START_QUIZ':
      return {
        ...etatInitial,
        status: 'playing',
        timeLeft: 60,
      };

    case 'ANSWER_QUESTION': {
      const { questionId, selectedAnswer, bonne_reponse, totalQuestions } = action.payload;
      const isCorrect = selectedAnswer === bonne_reponse;
      const newAnswers = [...state.answers, { questionId, selectedAnswer, isCorrect }];
      const newScore = state.score + (isCorrect ? 1 : 0);
      const isLastQuestion = state.currentIndex >= totalQuestions - 1;

      return {
        ...state,
        score: newScore,
        answers: newAnswers,
        status: isLastQuestion ? 'finished' : 'playing',
        currentIndex: isLastQuestion ? state.currentIndex : state.currentIndex + 1,
      };
    }

    case 'TICK': {
      const newTime = state.timeLeft - 1;
      if (newTime <= 0) {
        return { ...state, timeLeft: 0, status: 'finished' };
      }
      return { ...state, timeLeft: newTime };
    }

    case 'FINISH_QUIZ':
      return { ...state, status: 'finished', timeLeft: 0 };

    default:
      return state;
  }
}

function QuizEngine() {
  // Récupération des questions depuis l'API (et non plus du fichier static)
  const { data: questions, loading, error } = useFetch('/api/questions');
  const [state, dispatch] = useReducer(quizReducer, etatInitial);
  const timerRef = useRef(null);
  const { pseudo, setMeilleurScore } = useUser();
  const navigate = useNavigate();
  const scoreSubmittedRef = useRef(false); // éviter double envoi

  // Fonction d'envoi du score au backend
  const submitScore = async (finalScore) => {
    if (scoreSubmittedRef.current) return;
    scoreSubmittedRef.current = true;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/users/score', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ score: finalScore }),
      });

      if (response.ok) {
        const data = await response.json();
        setMeilleurScore(prev => Math.max(prev, data.bestScore));
      } else if (response.status === 401) {
        // Token invalide -> déconnexion
        localStorage.removeItem('token');
        navigate('/');
      } else {
        console.error('Erreur envoi score');
      }
    } catch (err) {
      console.error('Erreur réseau lors de l’envoi du score', err);
    }
  };

  // Gestion du timer
  useEffect(() => {
    if (state.status !== 'playing') return;

    timerRef.current = setInterval(() => {
      dispatch({ type: 'TICK' });
    }, 1000);

    return () => {
      clearInterval(timerRef.current);
      timerRef.current = null;
    };
  }, [state.status]);

  // Quand le quiz se termine (timeout ou dernière question répondue)
  useEffect(() => {
    if (state.status !== 'finished') return;

    const finish = async () => {
      await submitScore(state.score);
      navigate('/resultats', {
        replace: true,
        state: {
          score: state.score,
          total: questions?.length ?? 0,
          answers: state.answers,
          pseudo,
        },
      });
    };

    finish();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.status]); // Ne dépend que de state.status pour éviter appels multiples

  const handleAnswer = (selectedAnswer) => {
    if (state.status !== 'playing') return;
    const currentQuestion = questions[state.currentIndex];
    dispatch({
      type: 'ANSWER_QUESTION',
      payload: {
        questionId: currentQuestion.id,
        selectedAnswer,
        bonne_reponse: currentQuestion.bonne_reponse,
        totalQuestions: questions.length,
      },
    });
  };

  // Chargement des questions
  if (loading || !questions) {
    return (
      <div className="quiz-center">
        <div className="spinner" aria-label="Chargement des questions"></div>
        <p>Chargement des questions...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="quiz-center quiz-error">
        <span className="error-icon">⚠️</span>
        <h2>Erreur de chargement</h2>
        <p>{error}</p>
        <button className="btn-primary" onClick={() => window.location.reload()}>
          Réessayer
        </button>
      </div>
    );
  }

  // Écran d'accueil du quiz
  if (state.status === 'idle') {
    return (
      <div className="quiz-center">
        <div className="start-card">
          <h2>Prêt à jouer, <span className="highlight">{pseudo}</span> ?</h2>
          <div className="start-infos">
            <div className="start-info-item">
              <span className="info-icon">📋</span>
              <span>{questions.length} questions</span>
            </div>
            <div className="start-info-item">
              <span className="info-icon">⏱️</span>
              <span>60 secondes</span>
            </div>
            <div className="start-info-item">
              <span className="info-icon">🎯</span>
              <span>4 catégories</span>
            </div>
          </div>
          <button
            className="btn-primary btn-large"
            onClick={() => dispatch({ type: 'START_QUIZ' })}
          >
            Lancer le Quiz ⚡
          </button>
        </div>
      </div>
    );
  }

  // Quiz en cours
  const currentQuestion = questions[state.currentIndex];
  const progressPercent = (state.currentIndex / questions.length) * 100;
  const timerClass =
    state.timeLeft <= 5 ? 'timer timer-danger' :
    state.timeLeft <= 15 ? 'timer timer-warning' :
    'timer';
  const LABELS = ['A', 'B', 'C', 'D'];

  return (
    <div className="quiz-page">
      <div className="progress-bar-container" role="progressbar"
           aria-valuenow={state.currentIndex + 1} aria-valuemax={questions.length}>
        <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }}></div>
      </div>

      <header className="quiz-header">
        <div className={timerClass}>
          <span className="timer-icon">⏱</span>
          <span className="timer-value">
            {String(state.timeLeft).padStart(2, '0')}s
          </span>
        </div>

        <div className="question-counter">
          Question <strong>{state.currentIndex + 1}</strong> / {questions.length}
        </div>

        <div className="quiz-score">
          Score : <strong>{state.score}</strong>
        </div>
      </header>

      <main className="quiz-body">
        <div className="question-card">
          <span className="categorie-badge">{currentQuestion.categorie}</span>
          <h2 className="question-text">{currentQuestion.libelle}</h2>
          <div className="options-grid">
            {currentQuestion.options.map((option, index) => (
              <button
                key={option}
                className="option-btn"
                onClick={() => handleAnswer(option)}
              >
                <span className="option-label">{LABELS[index]}</span>
                <span className="option-text">{option}</span>
              </button>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

export default QuizEngine;