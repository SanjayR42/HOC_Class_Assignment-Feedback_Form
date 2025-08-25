import FeedbackForm from "./components/FeedbackForm";
import withValidation from "./hoc/withValidation";
import withAuthentication from "./hoc/withAuthentication";
import withLogging from "./hoc/withLogging";

const EnhancedForm = withAuthentication(
  withValidation(withLogging(FeedbackForm))
);

export default function App() {
  return (
    <div className="container">
      <h1>Employee Feedback</h1>
      <EnhancedForm />
    </div>
  );
}
