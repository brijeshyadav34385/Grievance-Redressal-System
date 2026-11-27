
import React from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  FilePlus2,
  ClipboardCheck,
  MessageSquare,
  Clock,
  ArrowRight,
  CheckCircle2,
  Users,
  Search,
} from "lucide-react";
import "./Home.css";

const Home = () => {
  return (
    <div className="grs-home">

      {/* Navbar */}
      <nav className="grs-navbar">
        <Link to="/" className="grs-logo">
          <ShieldCheck size={30} />
          <span>GRS</span>
        </Link>

        <div className="grs-nav-links">
          <Link to="/">Home</Link>
          <Link to="/login">Student Login</Link>
          <Link to="/register">Register</Link>
          <Link to="/admin-login" className="admin-nav">
            Admin Login
          </Link>
        </div>

        <Link to="/login" className="mobile-login">
          Login <ArrowRight size={17} />
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="grs-hero">
        <div className="hero-content">
          <div className="hero-tag">
            <span className="tag-dot"></span>
            STUDENT GRIEVANCE PORTAL
          </div>

          <h1>
            Your Voice Matters.
            <span> We Make It Count.</span>
          </h1>

          <p>
            A smarter and transparent platform for students to
            report complaints, track grievance status and connect
            directly with college administration.
          </p>

          <div className="hero-buttons">
            <Link to="/register" className="primary-btn">
              Register a Complaint
              <ArrowRight size={19} />
            </Link>

            <Link to="/login" className="secondary-btn">
              Student Login
            </Link>
          </div>

          <div className="hero-trust">
            <ShieldCheck size={19} />
            <span>Simple. Secure. Transparent.</span>
          </div>
        </div>

        {/* CSS Based Illustration */}
        <div className="hero-visual">
          <div className="visual-circle circle-one"></div>
          <div className="visual-circle circle-two"></div>

          <div className="visual-card main-visual-card">
            <div className="visual-header">
              <div className="visual-brand">
                <ShieldCheck size={23} />
                <span>GRS Portal</span>
              </div>
              <span className="live-dot"></span>
            </div>

            <div className="visual-welcome">
              <span>STUDENT DASHBOARD</span>
              <h3>Welcome back!</h3>
              <p>Your complaints, all in one place.</p>
            </div>

            <div className="visual-stats">
              <div className="visual-stat">
                <div className="stat-icon blue-icon">
                  <FilePlus2 size={21} />
                </div>
                <div>
                  <strong>Submit</strong>
                  <small>New complaint</small>
                </div>
              </div>

              <div className="visual-stat">
                <div className="stat-icon orange-icon">
                  <Clock size={21} />
                </div>
                <div>
                  <strong>Track</strong>
                  <small>Check progress</small>
                </div>
              </div>

              <div className="visual-stat">
                <div className="stat-icon green-icon">
                  <CheckCircle2 size={21} />
                </div>
                <div>
                  <strong>Resolve</strong>
                  <small>Get solutions</small>
                </div>
              </div>
            </div>

            <div className="visual-progress">
              <div className="progress-title">
                <span>Complaint status</span>
                <span className="progress-badge">In Progress</span>
              </div>

              <div className="progress-track">
                <div className="progress-fill"></div>
              </div>

              <small>Stay updated on your grievance</small>
            </div>
          </div>

          <div className="floating-card floating-top">
            <div className="floating-icon success-floating">
              <CheckCircle2 size={23} />
            </div>
            <div>
              <strong>Issue Resolved!</strong>
              <small>Complaint updated</small>
            </div>
          </div>

          <div className="floating-card floating-bottom">
            <div className="floating-icon message-floating">
              <MessageSquare size={22} />
            </div>
            <div>
              <strong>Stay Connected</strong>
              <small>Admin communication</small>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="grs-features">
        <div className="section-heading">
          <span>OUR SERVICES</span>
          <h2>Making Grievance Management Easier</h2>
          <p>
            Everything students need to raise and track their concerns.
          </p>
        </div>

        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon feature-blue">
              <FilePlus2 size={27} />
            </div>
            <h3>Easy Complaint Submission</h3>
            <p>
              Submit your college-related complaints with
              descriptions and supporting details.
            </p>
            <Link to="/register">
              Get Started <ArrowRight size={16} />
            </Link>
          </div>

          <div className="feature-card">
            <div className="feature-icon feature-orange">
              <ClipboardCheck size={27} />
            </div>
            <h3>Real-time Tracking</h3>
            <p>
              Track the progress of your complaints and
              stay informed about their status.
            </p>
            <Link to="/login">
              Track Complaint <ArrowRight size={16} />
            </Link>
          </div>

          <div className="feature-card">
            <div className="feature-icon feature-green">
              <MessageSquare size={27} />
            </div>
            <h3>Admin Communication</h3>
            <p>
              Stay connected with college administration
              regarding your submitted grievances.
            </p>
            <Link to="/login">
              Student Login <ArrowRight size={16} />
            </Link>
          </div>

          <div className="feature-card">
            <div className="feature-icon feature-purple">
              <ShieldCheck size={27} />
            </div>
            <h3>Secure & Transparent</h3>
            <p>
              A structured platform designed to make
              grievance management transparent.
            </p>
            <Link to="/register">
              Join Now <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="grs-how">
        <div className="section-heading">
          <span>SIMPLE PROCESS</span>
          <h2>How GRS Works</h2>
          <p>Three simple steps to raise your grievance.</p>
        </div>

        <div className="steps-grid">
          <div className="step-card">
            <div className="step-number">01</div>
            <div className="step-icon">
              <Users size={27} />
            </div>
            <h3>Register & Submit</h3>
            <p>Create your account and submit your complaint.</p>
          </div>

          <div className="step-card">
            <div className="step-number">02</div>
            <div className="step-icon">
              <Search size={27} />
            </div>
            <h3>Review & Track</h3>
            <p>
              Administration reviews your grievance and updates its status.
            </p>
          </div>

          <div className="step-card">
            <div className="step-number">03</div>
            <div className="step-icon">
              <CheckCircle2 size={27} />
            </div>
            <h3>Get Resolution</h3>
            <p>Follow the progress and receive the resolution.</p>
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="grs-cta">
        <div>
          <span>YOUR CONCERN MATTERS</span>
          <h2>Be Heard. Get Your Issues Resolved.</h2>
          <p>
            Take the first step towards a better college experience.
          </p>
        </div>

        <Link to="/register" className="cta-btn">
          Register Now <ArrowRight size={18} />
        </Link>
      </section>

      {/* Footer - No Navigation Links */}
      <footer className="grs-footer">
        <div className="footer-brand">
          <ShieldCheck size={25} />
          <strong>GRS Portal</strong>
        </div>

        <p>Student Grievance Redressal System</p>

        <div className="footer-bottom">
          © {new Date().getFullYear()} GRS. All rights reserved.
        </div>
      </footer>

    </div>
  );
};

export default Home;
