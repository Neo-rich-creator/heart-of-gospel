import { Link } from "react-router-dom";

export default function Welcome() {
  return (
    <main className="welcome-page">
      <div className="welcome-content">
        <div className="logo-circle">
  <img
    src="/images/Heart logo.png"
    alt="Heart Of Gospel"
    className="welcome-logo"
  />
</div>

        <p className="welcome-subtitle">
          WELCOME TO
        </p>

        <h1 className="welcome-title">
          HEART OF GOSPEL
          <span> MINISTRY </span>
        </h1>

        <div className="gold-line"></div>
        <div className="bible-verse">
          <p>
            "For we walk by faith, not by sight."
          </p>
          <strong>2 Corinthians 5:7</strong>
        </div>

        <Link to="/register" className="welcome-button">
          JOIN OUR FAMILY
          <span> → </span>
        </Link>

      </div>

      <footer className="welcome-footer">
        SPREADING LOVE • SHARING FAITH • PREACHING CHRIST
      </footer>

    </main>
  );
}
