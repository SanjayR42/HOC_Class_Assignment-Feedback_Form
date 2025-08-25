import { useState } from "react";
import Login from "../components/Login";

export default function withAuthentication(WrappedComponent) {
  return function AuthComponent(props) {
    const [user, setUser] = useState(null);

    if (!user) {
      return <Login onLogin={(username) => setUser(username)} />;
    }

    return <WrappedComponent {...props} user={user} />;
  };
}
