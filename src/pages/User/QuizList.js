import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import axios from "axios";

import "../../styles/quiz.css";


function QuizList() {
const navigate = useNavigate();

// Quiz data store karne ke liye
const [quizzes, setQuizzes] = useState([]);

// Loading state
const [loading, setLoading] = useState(true);

  useEffect(() => {

  const fetchQuizzes = async () => {

    try {

      // Login token lena
      const token = localStorage.getItem("token");

      // Backend API call
      const response = await axios.get(
        "https://quizzmaster-backend-xf7q.onrender.com/api/quizzes",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Quiz data state me save
      setQuizzes(response.data.quizzes);

    } catch (error) {

      console.log(error);

      alert("Failed to load quizzes");

    } finally {

      setLoading(false);

    }
  };

  fetchQuizzes();

}, []);
   if (loading) {
  return <h2>Loading Quizzes...</h2>;
}
  return (
 
    <div className="quiz-page">
      <div className="quiz-header">
        <h1>Available Quizzes</h1>

        <p>Choose a quiz and test your knowledge.</p>
      </div>

      <div className="quiz-list-grid">
        {quizzes.map((quiz) => (
          <div key={quiz.id} className="quiz-item">
            <h2>{quiz.title}</h2>

            <p>
  Questions: {quiz.questions.length}
</p>

            <p>Duration: {quiz.duration} Minutes</p>

            <button
  onClick={() =>
    navigate(`/attempt/${quiz._id}`)
  }
>
  Start Quiz
</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default QuizList;
