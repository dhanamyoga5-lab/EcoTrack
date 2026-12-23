
import { Link } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

function Home() {
  const features = [
    {
      icon: "📝",
      title: "Report Waste",
      description:
        "Easily report garbage problems in your neighbourhood.",
    },
    {
      icon: "📍",
      title: "Track Reports",
      description:
        "Monitor the progress of your submitted waste reports.",
    },
    {
      icon: "⚙️",
      title: "Smart Management",
      description:
        "Help administrators manage and update waste collection.",
    },
    {
      icon: "🌱",
      title: "Clean Environment",
      description:
        "Work together to create cleaner and healthier communities.",
    },
  ];

  const steps = [
    {
      number: "01",
      icon: "📝",
      title: "Submit a Report",
      description:
        "Citizens submit details about garbage problems in their area.",
    },
    {
      number: "02",
      icon: "🔍",
      title: "Admin Reviews",
      description:
        "Administrators review reports and update their progress.",
    },
    {
      number: "03",
      icon: "♻️",
      title: "Waste Collected",
      description:
        "The report status is updated when waste collection is completed.",
    },
  ];

  return (
    <MainLayout>
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-label">
            ♻️ SMART WASTE MANAGEMENT
          </span>

          <h1>
            Building a Cleaner
            <span> Tomorrow Together.</span>
          </h1>

          <p className="hero-description">
            Join EcoTrack to report waste problems, track
            garbage collection and help create cleaner,
            healthier communities.
          </p>

          <div className="hero-buttons">
            <Link to="/register" className="primary-button">
              Get Started →
            </Link>

            <Link to="/login" className="secondary-button">
              Login
            </Link>
          </div>

          <p className="hero-tagline">
            Bridging Communities for a Cleaner Tomorrow.
          </p>
        </div>

        <div className="hero-visual">
          <div className="eco-circle">
            <span>🌳</span>
            <span>♻️</span>
            <span>🌱</span>
          </div>

          <h2>Think Green.</h2>
          <p>Keep Our Environment Clean.</p>
        </div>
      </section>

      <section className="features-section">
        <div className="section-heading">
          <span>OUR FEATURES</span>
          <h2>Making Waste Management Smarter</h2>
          <p>
            Simple tools that help communities manage waste
            more effectively.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div className="feature-card" key={index}>
              <div className="feature-icon">
                {feature.icon}
              </div>

              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="how-section">
        <div className="section-heading">
          <span>HOW IT WORKS</span>
          <h2>Three Simple Steps to a Cleaner Community</h2>
          <p>
            EcoTrack makes waste reporting and management
            simple for everyone.
          </p>
        </div>

        <div className="steps-grid">
          {steps.map((step) => (
            <div className="step-card" key={step.number}>
              <span className="step-number">
                {step.number}
              </span>

              <div className="step-icon">
                {step.icon}
              </div>

              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="portal-section">
        <div className="section-heading">
          <span>GET STARTED</span>
          <h2>Choose Your EcoTrack Portal</h2>
          <p>
            Access the appropriate portal to participate
            in smarter waste management.
          </p>
        </div>

        <div className="portal-grid">
          <div className="portal-card citizen-portal">
            <div className="portal-icon">👥</div>

            <h3>Citizen Portal</h3>

            <p>
              Register, report waste problems and track
              the status of your submitted reports.
            </p>

            <Link to="/register" className="primary-button">
             Join EcoTrack as Citizen →
            </Link>
          </div>

          <div className="portal-card admin-portal">
            <div className="portal-icon">🛡️</div>

            <h3>Admin Portal</h3>

            <p>
              Login to review waste reports, manage
              collection progress and oversee activities.
            </p>

            <Link to="/login" className="primary-button">
              Admin Login →
            </Link>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}

export default Home;
