function QuestionCard({
  question,
  selectedAnswer,
  onSelect,
}) {
  return (
    <div className="question-card">
      <h2>{question.question}</h2>

      <div className="options-container">
        {question.options.map((option, index) => (
          <button
            key={index}
            className={`option-btn ${
              selectedAnswer === option
                ? "selected"
                : ""
            }`}
            onClick={() => onSelect(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

export default QuestionCard;