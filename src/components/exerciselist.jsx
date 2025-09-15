import React, { useState } from "react";
import ExerciseCard from "./exercisecard.jsx";
// import "./ExerciseList.css";
import '../css/exerciselist.css'



function ExerciseList({ exercises }) {
  if (!exercises || exercises.length === 0) {
    return <p>No exercises found.</p>;
  }
  return (
    <div className="exercise-list">
      {exercises.map((exercise, idx) => (
        <ExerciseCard key={idx} exercise={exercise} />
      ))}
    </div>
  );
}

export default ExerciseList;
