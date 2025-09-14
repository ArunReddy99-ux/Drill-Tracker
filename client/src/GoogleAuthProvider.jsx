import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google"; // GoogleAuthProvider.js

import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch() {
    // Log error if needed
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ color: "red" }}>
          Google Login failed to load. Please check your Client ID or try again
          later.
        </div>
      );
    }
    return this.props.children;
  }
}

export default function GoogleAuth({ onLogin }) {
  const [error, setError] = React.useState(null);
  return (
    <ErrorBoundary>
      <GoogleOAuthProvider
        clientId={
          import.meta.env.VITE_REACT_APP_GOOGLE_CLIENT_ID ||
          "YOUR_GOOGLE_CLIENT_ID"
        }
      >
        <GoogleLogin
          onSuccess={(credentialResponse) => {
            onLogin(credentialResponse);
          }}
          onError={() => setError("Login Failed")}
        />
        {error && <div style={{ color: "red" }}>{error}</div>}
      </GoogleOAuthProvider>
    </ErrorBoundary>
  );
}
