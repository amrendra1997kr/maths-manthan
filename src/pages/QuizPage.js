import React, { useState, useEffect } from "react";
import { addScore, getMyScores } from "../utils/firestore";
import { questions } from "../utils/questions";
import { useNavigate } from "react-router-dom";

export default function QuizPage() {
  const [difficulty, setDifficulty] = useState("easy");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15); // 15 sec timer
  const navigate = useNavigate();

  const currentQuestions = questions[difficulty];

  useEffect(() => {
    if (showResult) return;
    if (timeLeft === 0) {
      handleAnswer(null); // Time up, no points
      return;
    }
    const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, showResult]);

  const handleAnswer = (option) => {
    if (option === currentQuestions[currentIndex].answer) {
      setScore(score + 10);
    }
    if (currentIndex + 1 < currentQuestions.length) {
      setCurrentIndex(currentIndex + 1);
      setTimeLeft(15); // reset timer
    } else {
      setShowResult(true);
    }
  };

  const handleSaveScore = async () => {
    try {
      await addScore(score, difficulty); // pass difficulty
      const myScores = await getMyScores();
      console.log("All your scores:", myScores);
      alert(`Score saved! Final score: ${score}\nBadge: ${getBadge(score)}`);
      navigate("/");
    } catch (err) {
      alert(err.message);
    }
  };
  

  const getBadge = (score) => {
    if (score >= 60) return "🏆 Gold";
    if (score >= 40) return "🥈 Silver";
    if (score >= 20) return "🥉 Bronze";
    return "⭐ Participant";
  };

  if (showResult) {
    return (
      <div style={{ textAlign: "center", marginTop: "5rem" }}>
        <h2>Quiz Completed!</h2>
        <p>Final Score: {score}</p>
        <p>Badge: {getBadge(score)}</p>
        <button onClick={handleSaveScore}>Save Score</button>
      </div>
    );
  }

  return (
    <div style={{ textAlign: "center", marginTop: "3rem" }}>
      <h2>Difficulty: {difficulty.toUpperCase()}</h2>
      <h3>Question {currentIndex + 1} of {currentQuestions.length}</h3>
      <p style={{ fontSize: "1.5rem" }}>{currentQuestions[currentIndex].question}</p>
      <div>
        {currentQuestions[currentIndex].options.map((option) => (
          <button
            key={option}
            style={{ margin: "0.5rem", padding: "0.5rem 1rem" }}
            onClick={() => handleAnswer(option)}
          >
            {option}
          </button>
        ))}
      </div>
      <p>Time Left: {timeLeft}s</p>
      <p>Current Score: {score}</p>
      <div style={{ marginTop: "1rem" }}>
        <button onClick={() => setDifficulty("easy")}>Easy</button>
        <button onClick={() => setDifficulty("medium")}>Medium</button>
        <button onClick={() => setDifficulty("hard")}>Hard</button>
      </div>
    </div>
  );
}
