import React from "react";

export default function FeedbackList({ feedback }) {
  if (feedback.length === 0) {
    return <p>No feedbacks yet</p>;
  }

  return (
    <div className="card">
      <h2>Recent Feedbacks</h2>
      {feedback.map((item) => (
        <div key={item.id} className="feedback-item">
          <p><strong>{item.name}</strong> ({item.date})</p>
          <p>Rating: {item.rating}/5</p>
          <p>{item.message}</p>
        </div>
      ))}
    </div>
  );
}

