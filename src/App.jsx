import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/navbar.jsx'
import ExerciseCard from './components/exercisecard.jsx'
import ExerciseList from './components/exerciselist.jsx'
// import exercises from './components/exercise.jsx'
import workoutPlan from './components/workoutplan.js'
import DayCard from './components/daycard.jsx'
import daysData from './components/daysdata.jsx'

function App() {
  
  const [selectedDay, setSelectedDay] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const exercises = selectedDay ? workoutPlan[selectedDay] || [] : [];
  const filteredExercises = exercises.filter((ex) =>
    ex.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <Navbar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <div className="app-container">
        {!selectedDay ? (
          <div className="day-cards-grid">
            {daysData.map((dayObj) => (
              <DayCard
                key={dayObj.day}
                day={dayObj.day}
                image={dayObj.image}
                tagline={dayObj.tagline}
                onClick={() => setSelectedDay(dayObj.day)}
              />
            ))}
          </div>
        ) : (
          <>
            <button className="back-btn" onClick={() => setSelectedDay(null)}>
              ← Back to Days
            </button>
            <h2 className="selected-day-heading">{selectedDay} Exercises</h2>
            <ExerciseList exercises={filteredExercises} />
          </>
        )}
      </div>
    </>
  );
}


export default App;
