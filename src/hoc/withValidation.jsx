import { useState } from "react";

export default function withValidation(WrappedComponent) {
  return function ValidatedComponent(props) {
    const [error, setError] = useState("");

    const handleSubmit = (formData) => {
      if (!formData.milestone) {
        setError("Please select Yes or No.");
        console.log("Validation Error: Milestone not selected.");
        return;
      }
      if (!formData.comments.trim()) {
        setError("Comments cannot be empty.");
        console.log("Validation Error: Empty comments.");
        return;
      }
      setError("");
      if (props.onSubmit) props.onSubmit(formData);
    };

    return <WrappedComponent {...props} onSubmit={handleSubmit} error={error} />;
  };
}
