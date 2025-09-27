import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { auth, db } from './firebase';
import warriorQuiz from '../data/warriorQuiz';
import { doc, setDoc } from 'firebase/firestore';
import '../pages/vanilla/Quiz.css';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Quiz = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const warriorName = decodeURIComponent(location.pathname.split('/').pop());
  const isGuest = location.state?.guest === true;

  const [userId, setUserId] = useState(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [timer, setTimer] = useState(30);
  const [answers, setAnswers] = useState([]);

  const questions = warriorQuiz[warriorName] || [];

  useEffect(() => {
    if (isGuest) return;
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        setUserId(user.uid);
      }
    });
    return () => unsubscribe();
  }, [isGuest]);

  useEffect(() => {
    const countdown = setInterval(() => {
      setTimer((prev) => {
        if (prev === 1) {
          clearInterval(countdown);
          handleNext();
          return 30;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(countdown);
  }, [currentQ]);

  const handleOption = (option) => {
    setSelected(option);
    const isCorrect = option === questions[currentQ].answer;
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }

    const answerData = {
      question: questions[currentQ].question,
      selected: option,
      correct: questions[currentQ].answer,
      explanation: questions[currentQ].explanation,
      isCorrect,
    };

    setAnswers((prev) => [...prev, answerData]);
  };

  const handleNext = () => {
    if (currentQ + 1 < questions.length) {
      setCurrentQ(currentQ + 1);
      setSelected(null);
      setTimer(30);
    } else {
      setShowResult(true);
      if (userId) saveScore();
    }
  };

  const saveScore = async () => {
    const scoreRef = doc(db, 'users', userId, 'quizScores', warriorName);
    await setDoc(scoreRef, {
      score,
      total: questions.length,
      answers,
      timestamp: Date.now(),
    });
  };

  if (isGuest && !userId) {
    return (
      <div className="quiz-guest">
        <h2>Login Required for Quiz</h2>
        <p>You need to log in to attempt the quiz.</p>
        <button onClick={() => navigate('/login')}>Log In Now</button>
      </div>
    );
  }

  const COLORS = ['#4caf50', '#f44336'];

  const pieData = [
    { name: 'Correct', value: score },
    { name: 'Incorrect', value: questions.length - score },
  ];

  return (
    <div className="quiz-container">
      {!showResult ? (
        <div className="quiz-card">
          <h2 className="quiz-title">
            {warriorName} Quiz - Question {currentQ + 1}/{questions.length}
          </h2>
          <p className="quiz-question">{questions[currentQ].question}</p>
          <div className="quiz-options">
            {questions[currentQ].options.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleOption(opt)}
                disabled={selected}
                className={`quiz-option ${
                  selected
                    ? opt === questions[currentQ].answer
                      ? 'correct'
                      : selected === opt
                      ? 'incorrect'
                      : ''
                    : ''
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
          {selected && (
            <>
              <p className="quiz-explanation">
                Explanation: {questions[currentQ].explanation}
              </p>
              <button onClick={handleNext} className="quiz-next">
                {currentQ + 1 === questions.length ? 'Finish Quiz' : 'Next'}
              </button>
            </>
          )}
          <div className="quiz-timer">⏳ {timer} seconds</div>
        </div>
      ) : (
        <div className="quiz-result">
          <h2>🎉 Quiz Complete!</h2>
          <p>Your score: {score}/{questions.length}</p>

          <div style={{ width: '100%', maxWidth: '400px', margin: '2rem auto' }}>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label
                >
                  {pieData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="quiz-review">
            <h3>📘 Answer Review:</h3>
            {answers.map((ans, i) => (
              <div key={i} className={`review-box ${ans.isCorrect ? 'correct' : 'incorrect'}`}>
                <p><strong>Q{i + 1}: {ans.question}</strong></p>
                <p>Your Answer: {ans.selected}</p>
                <p>Correct Answer: {ans.correct}</p>
                <p>Explanation: {ans.explanation}</p>
              </div>
            ))}
          </div>

          <button onClick={() => navigate('/select')} className="quiz-next">
            🔙 Back to Warriors
          </button>
        </div>
      )}
    </div>
  );
};

export default Quiz;
