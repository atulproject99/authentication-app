import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import AuthService from "../service/auth-service";
import "../styles/Auth.css";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      // First try to get user from local session
      const localUser = AuthService.getUser();
      if (localUser) {
        setUser(localUser);
        setLoading(false);
      }

      // Then verify with API
      const { error, value } = await AuthService.getCurrentUser();
      if (error) {
        // If API fails and we don't have a local user, redirect
        if (!localUser) {
          setError(error);
          setTimeout(() => navigate({ to: "/login" }), 2000);
        }
      } else {
        setUser(value.data);
      }
      setLoading(false);
    };

    fetchUser();
  }, [navigate]);

  const handleLogout = async () => {
    setLoading(true);
    await AuthService.logout();
    navigate({ to: "/login" });
  };

  if (loading && !user) {
    return (
      <div className="auth-page">
        <div className="auth-container">
          <div className="loading-spinner"></div>
          <p style={{ textAlign: 'center', marginTop: '10px' }}>Loading profile...</p>
        </div>
      </div>
    );
  }

  if (error && !user) {
    return (
      <div className="auth-page">
        <div className="auth-container">
          <div className="alert error">{error}</div>
          <p style={{ textAlign: 'center' }}>Redirecting to login...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className="auth-container profile-container">
        <div className="auth-header">
          <h1>User Profile</h1>
          <p>Welcome back, {user?.username}!</p>
        </div>

        {user && (
          <div className="profile-details">
            <div className="detail-item">
              <span className="detail-label">Username</span>
              <span className="detail-value">{user.username}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Email</span>
              <span className="detail-value">{user.email}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Role</span>
              <span className="detail-badge">{user.role}</span>
            </div>
          </div>
        )}

        <button onClick={handleLogout} className="auth-button logout-button">
          Logout
        </button>
      </div>
    </div>
  );
}
