import { useState, useEffect } from "react";

import { useNavigate, useParams } from "react-router-dom";

import axios from "axios";

import QuestionCard from "../../components/QuestionCard";

import "../../styles/attemptQuiz.css";

function AttemptQuiz() {
  const navigate = useNavigate();

  // URL se quiz id lena
  const { id } = useParams();

  const [quiz, setQuiz] = useState(null);

  const [questions, setQuestions] = useState([]);

  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [answers, setAnswers] = useState({});

  const [timeLeft, setTimeLeft] = useState();

  const [showPalette, setShowPalette] = useState(false);

  const handleAnswerSelect = (option) => {
    setAnswers({
      ...answers,
      [questions[currentQuestion]._id]: option,
    });
  };

  const handleSubmit = async () => {
    try {
      const token = localStorage.getItem("token");

      const formattedAnswers = Object.keys(answers).map((questionId) => ({
        questionId,
        selectedAnswer: answers[questionId],
      }));

      const response = await axios.post(
        `https://quizzmaster-backend-xf7q.onrender.com/api/quizzes/${id}/submit`,
        {
          answers: formattedAnswers,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      navigate("/result", {
        state: {
          score: response.data.score,
          total: response.data.totalQuestions,
        },
      });
    } catch (error) {
      console.log(error);

      alert("Failed to submit quiz");
    }
  };

    useEffect(() => {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "instant",
  });
}, []);



  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          `https://quizzmaster-backend-xf7q.onrender.com/api/quizzes/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        setQuiz(response.data.quiz);

        setQuestions(response.data.quiz.questions);

        setTimeLeft(response.data.quiz.duration * 60);
      } catch (error) {
        console.log(error);

        alert("Failed to load quiz");
      }
    };

    fetchQuiz();
  }, [id]);

  const minutes = Math.floor(timeLeft / 60);

  const seconds = timeLeft % 60;

  if (!quiz) {
    return <h2>Loading Quiz...</h2>;
  }
  return (
    <div className="attempt-container">
      <div className="attempt-header">
        <h1>{quiz.title}</h1>

        <h3 className="timer">
          ⏰ Time Left: {minutes}:{seconds < 10 ? `0${seconds}` : seconds}
        </h3>

        <p>
          Question {currentQuestion + 1} of {questions.length}
        </p>
      </div>

      <div className="quiz-layout">
        <div className="quiz-main">
          <QuestionCard
            question={questions[currentQuestion]}
            selectedAnswer={answers[questions[currentQuestion]._id]}
            onSelect={handleAnswerSelect}
          />

          {showPalette && (
            <div className="palette-overlay">
              <div className="palette-modal">
                <div className="palette-header">
                  <h2>Question Palette</h2>

                  <button
                    className="close-btn"
                    onClick={() => setShowPalette(false)}
                  >
                    ✖
                  </button>
                </div>

                <div className="palette-grid">
                  {questions.map((q, index) => (
                    <button
                      key={q._id}
                      className={`question-number
              ${
                currentQuestion === index
                  ? "current"
                  : answers[q._id]
                    ? "attempted"
                    : "not-attempted"
              }`}
                      onClick={() => {
                        setCurrentQuestion(index);
                        setShowPalette(false);
                      }}
                    >
                      {index + 1}
                    </button>
                  ))}
                </div>

                <div className="palette-info">
                  <p>✅ Attempted :{Object.keys(answers).length}</p>

                  <p>
                    ❌ Not Attempted :
                    {questions.length - Object.keys(answers).length}
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="quiz-navigation">
            <button
              disabled={currentQuestion === 0}
              onClick={() => setCurrentQuestion(currentQuestion - 1)}
            >
              Previous
            </button>

            <button
              className="question-btn"
              onClick={() => setShowPalette(true)}
            >
              Questions
            </button>

            {currentQuestion === questions.length - 1 ? (
              <button onClick={handleSubmit}>Submit Quiz</button>
            ) : (
              <button onClick={() => setCurrentQuestion(currentQuestion + 1)}>
                Next
              </button>
            )}
          </div>
        </div>

        {/* <div className="quiz-sidebar">
          <h3>Questions</h3>

          <div className="question-palette">
            {questions.map((question, index) => (
              <button
                key={question._id}
                className={`question-number
            ${
              currentQuestion === index
                ? "current"
                : answers[question._id]
                  ? "attempted"
                  : "not-attempted"
            }`}
                onClick={() => setCurrentQuestion(index)}
              >
                {index + 1}
              </button>
            ))}
          </div>

          <div className="palette-info">
            <p>✅ Attempted: {Object.keys(answers).length}</p>

            <p>
              ❌ Not Attempted:
              {questions.length - Object.keys(answers).length}
            </p>
          </div>
        </div> */}
      </div>
      {/* <div className="attempt-container">
        <button
          className="palette-btn"
          onClick={() => setShowPalette(!showPalette)}
        >
          Questions ({Object.keys(answers).length}/{questions.length})
        </button>
      </div> */}
    </div>
  );
}

export default AttemptQuiz;
