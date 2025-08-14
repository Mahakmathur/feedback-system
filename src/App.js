import React, { useState } from "react";
import FeedbackForm from "./components/FeedbackForm";
import FeedbackList from "./components/FeedbackList";
import "./App.css";

export default function App() {
  const [feedback, setFeedback] = useState([]);

  const addFeedback = (newFeedback) => {
    setFeedback([newFeedback, ...feedback]);
  };

  return (
    <div className="container">
      <h1 className="title">Customer Feedback System</h1>
      <FeedbackForm onAddFeedback={addFeedback} />
      <FeedbackList feedback={feedback} />
    </div>
  );
}

