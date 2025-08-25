import { useEffect } from "react";

export default function withLogging(WrappedComponent) {
  return function LoggingComponent(props) {
    useEffect(() => {
      console.log("Form Opened");
      return () => console.log("Form Closed");
    }, []);

    const handleSubmit = (formData) => {
      console.log(`${formData.user} submitted:`, formData);
      if (props.onSubmit) props.onSubmit(formData);
    };

    return <WrappedComponent {...props} onSubmit={handleSubmit} />;
  };
}
