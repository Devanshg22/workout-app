import React from "react";
import '../css/daycard.css'

function DayCard({ day, image, tagline, onClick }) {
  return (
    <div className="zomato-day-card" onClick={onClick} tabIndex={0} role="button">
      <div className="day-img-wrap">
        <img src={image} alt={day + " workout"} className="day-img" />
        <div className="day-overlay">{tagline}</div>
      </div>
      <div className="day-title">{day}</div>
    </div>
  );
}

export default DayCard;
