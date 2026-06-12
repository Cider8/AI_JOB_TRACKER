import '../../styles/Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-main">
          <div className="footer-left">
            <p className="footer-copyright">
              © 2024 AI Job Tracker. Built with React and Tailwind CSS.
            </p>
          </div>
          <div className="footer-links">
            <a
              href="#"
              className="footer-link"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="footer-link"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="footer-link"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}