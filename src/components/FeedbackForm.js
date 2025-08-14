import React, { useState } from "react";

export default function FeedbackForm({ onAddFeedback }) {
  const [formData, setFormData] = useState({
    name: "",
    rating: 0,
    message: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.message || formData.rating === 0) {
      alert("Please fill all fields and provide a rating");
      return;
    }

    const newFeedback = {
      id: Date.now(),
      ...formData,
      date: new Date().toISOString().split("T")[0]
    };

    onAddFeedback(newFeedback);
    setFormData({ name: "", rating: 0, message: "" });
  };

  return (
    <div className="card">
      <h2>Submit Feedback</h2>
      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />

        <label>Rating (1-5)</label>
        <input
          type="number"
          name="rating"
          min="1"
          max="5"
          value={formData.rating}
          onChange={handleChange}
        />

        <label>Message</label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
        />

        <button type="submit" className="button">Submit Feedback</button>
      </form>
    </div>
  );
}

