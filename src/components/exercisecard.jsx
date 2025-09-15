import React from "react";
import '../css/exercisecard.css'

function ExerciseCard({ exercise }) {
  return (
    <div className="exercise-card" tabIndex={0}>
      {/* Optional: add icon or exercise image here */}
      <h3>{exercise.name}</h3>
      <div className="sets-container">
        <span className="sets-label">Sets</span>
        <span className="sets-count">
          {exercise.sets !== null && exercise.sets !== undefined ? exercise.sets : "N/A"}
        </span>
      </div>
    </div>
  );
}

export default ExerciseCard;
