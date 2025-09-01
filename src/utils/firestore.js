// src/utils/firestore.js
import { db } from "../firebase";
import { collection, addDoc, query, where, getDocs } from "firebase/firestore";
import { auth } from "../firebase";

// Add user score
export const addScore = async (score, difficulty) => {
  try {
    await addDoc(collection(db, "scores"), {
      userId: auth.currentUser.uid,
      score: score,
      difficulty: difficulty,   // <--- save difficulty
      timestamp: Date.now()
    });
    alert("Score saved!");
  } catch (err) {
    alert(err.message);
  }
};

// Get current user scores
export const getMyScores = async () => {
  const q = query(collection(db, "scores"), where("userId", "==", auth.currentUser.uid));
  const snapshot = await getDocs(q);
  const scores = snapshot.docs.map(doc => doc.data());
  return scores;
};
