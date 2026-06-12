import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useModal } from '../context/ModalContext';
import '../styles/Home.css';

export default function Home() {
  const { token } = useAuth();
  const { openLoginModal, openRegisterModal } = useModal();

  return (
    <div className="home-container">
      <div className="home-content">
        <div className="home-max-width">
          <h1 className="home-title">
            AI Job Tracker
          </h1>
          <p className="home-subtitle">
            Streamline your job search with the power of AI. Track applications, manage interviews,
            and get intelligent insights to land your dream job faster.
          </p>
          <div className="home-features-section">
            <h2 className="home-features-title">
              Key Features
            </h2>
            <div className="home-features-grid">
              <div className="home-feature-card">
                <h3 className="home-feature-title">
                  Smart Tracking
                </h3>
                <p className="home-feature-description">
                  Organize jobs by status with our intuitive Kanban board.
                </p>
              </div>
              <div className="home-feature-card">
                <h3 className="home-feature-title">
                  AI-Powered Insights
                </h3>
                <p className="home-feature-description">
                  Get personalized recommendations and analysis for your applications.
                </p>
              </div>
              <div className="home-feature-card">
                <h3 className="home-feature-title">
                  Progress Dashboard
                </h3>
                <p className="home-feature-description">
                  Visualize your job search progress with detailed analytics.
                </p>
              </div>
            </div>
          </div>
          {token ? (
            <div className="home-welcome">
              <p className="home-welcome-text">
                Welcome back! Ready to continue your job search?
              </p>
              <Link
                to="/board"
                className="home-dashboard-link"
              >
                Go to Dashboard
              </Link>
            </div>
          ) : (
            <div className="home-get-started">
              <p className="home-get-started-text">
                Get started today and take control of your career journey.
              </p>
              <div className="home-buttons">
                <button
                  onClick={openLoginModal}
                  className="home-signin"
                >
                  Sign In
                </button>
                <button
                  onClick={openRegisterModal}
                  className="home-signup"
                >
                  Create Account
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}