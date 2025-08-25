import { useState } from "react";

export default function FeedbackForm({ onSubmit, error, user }) {
  const [milestone, setMilestone] = useState("");
  const [comments, setComments] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ milestone, comments, user });
  };

  return (
    <form onSubmit={handleSubmit}>
      <p><strong>Welcome, {user}</strong></p>

      <label>MileStone2 Completed:</label>
      <select value={milestone} onChange={(e) => setMilestone(e.target.value)}>
        <option value="">-- Select --</option>
        <option value="Yes">Yes</option>
        <option value="No">No</option>
      </select>

      <label>Comments:</label>
      <textarea
        value={comments}
        onChange={(e) => setComments(e.target.value)}
        placeholder="Write your feedback..."
      />

      {error && <p className="error">{error}</p>}

      <button type="submit">Submit Feedback</button>
    </form>
  );
}
