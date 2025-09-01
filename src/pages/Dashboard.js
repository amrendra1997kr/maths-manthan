// src/pages/Dashboard.js
import React, { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { collection, query, where, getDocs, orderBy, doc, getDoc } from "firebase/firestore";
import { Link } from "react-router-dom";
import ProgressBar from "../components/ProgressBar";
import AnimatedBadge from "../components/AnimatedBadge";
import { questions } from "../utils/questions";

export default function Dashboard() {
  const [userName, setUserName] = useState("");
  const [scores, setScores] = useState([]);
  const [totalScore, setTotalScore] = useState(0);
  const [leaderboard, setLeaderboard] = useState([]);

  // Badge based on score
  const getBadge = (score) => {
    if (score >= 60) return "🏆 Gold";
    if (score >= 40) return "🥈 Silver";
    if (score >= 20) return "🥉 Bronze";
    return "⭐ Participant";
  };

  // Group scores by difficulty
  const groupedScores = scores.reduce((acc, curr) => {
    if (!acc[curr.difficulty]) acc[curr.difficulty] = [];
    acc[curr.difficulty].push(curr.score);
    return acc;
  }, {});

  // Total points per section
  const totalPointsPerSection = {
    easy: questions.easy.length * 10,
    medium: questions.medium.length * 10,
    hard: questions.hard.length * 10,
  };

  // Calculate progress percentage
  const getProgress = (level) => {
    if (!groupedScores[level]) return 0;
    const totalScored = groupedScores[level].reduce((a, b) => a + b, 0);
    return Math.round(Math.min((totalScored / totalPointsPerSection[level]) * 100, 100));
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch current user name
        const userDoc = await getDoc(doc(db, "users", auth.currentUser.uid));
        if (userDoc.exists()) setUserName(userDoc.data().name);

        // Fetch current user scores
        const q = query(collection(db, "scores"), where("userId", "==", auth.currentUser.uid));
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map(doc => doc.data());
        setScores(data);
        setTotalScore(data.reduce((acc, curr) => acc + curr.score, 0));

        // Fetch leaderboard (all scores, descending)
        const lbQuery = query(collection(db, "scores"), orderBy("score", "desc"));
        const lbSnapshot = await getDocs(lbQuery);
        const lbDataRaw = lbSnapshot.docs.map(doc => doc.data());

        // Map userId to name for leaderboard
        const lbData = await Promise.all(lbDataRaw.map(async (entry) => {
          const userDoc = await getDoc(doc(db, "users", entry.userId));
          return {
            ...entry,
            name: userDoc.exists() ? userDoc.data().name : entry.userId
          };
        }));

        setLeaderboard(lbData);

      } catch (err) {
        console.log(err.message);
      }
    };

    fetchData();
  }, []);

  const cardStyle = {
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "1rem",
    margin: "1rem auto",
    width: "300px",
    backgroundColor: "#f9f9f9",
    boxShadow: "0px 4px 6px rgba(0,0,0,0.1)"
  };

  return (
    <div style={{ padding: "2rem" }}>
      {/* Top: Welcome and total score */}
      <div style={{ textAlign: "center", marginBottom: "2rem" }}>
        <h1>Welcome, {userName}</h1>
        <h2>Total Score: {totalScore}</h2>
      </div>

      {/* Bottom: 3-column layout */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: "1rem"
        }}
      >
        {/* Left: Score Cards */}
        <div style={{ flex: "1 1 300px" }}>
          {["easy", "medium", "hard"].map(level => (
            <div key={level} style={cardStyle}>
              <h3>{level.toUpperCase()} Section</h3>
              {groupedScores[level] ? (
                <ul style={{ listStyle: "none", padding: 0 }}>
                  {groupedScores[level].map((score, index) => (
                    <li key={index} style={{ margin: "0.5rem 0" }}>
                      Attempt {index + 1}: {score} points
                      <AnimatedBadge score={score}>{getBadge(score)}</AnimatedBadge>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>No attempts yet</p>
              )}
              <ProgressBar progress={getProgress(level)} />
            </div>
          ))}
        </div>

        {/* Center: Start Quiz Button */}
        <div style={{
          flex: "0 1 200px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}>
          <Link to="/quiz">
            <button style={{
              padding: "1rem 2rem",
              fontSize: "1.2rem",
              borderRadius: "8px",
              backgroundColor: "#00BFFF",
              color: "#fff",
              border: "none"
            }}>
              Start Quiz
            </button>
          </Link>
        </div>

        {/* Right: Leaderboard */}
        <div style={{ flex: "1 1 300px" }}>
          <div style={{ ...cardStyle }}>
            <h2>Leaderboard</h2>
            <ol style={{ textAlign: "left", paddingLeft: "1rem" }}>
              {leaderboard.slice(0, 10).map((entry, index) => (
                <li key={index} style={{ margin: "0.5rem 0" }}>
                  {entry.userId === auth.currentUser.uid ? <strong>{entry.name}</strong> : entry.name} : {entry.score} pts
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
