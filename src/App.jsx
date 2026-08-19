import React, { useState } from "react";

const COURSES = [
  {
    id: "college",
    number: "01",
    title: "College Admission",
    shortTitle: "College",
    tagline: "Build your path to college.",
    description:
      "A guided journey to help students understand college choices, applications, essays, scholarships, and interviews.",
    icon: "🎓",
    lessons: [
      "College Search & Selection",
      "Understanding Admission Requirements",
      "Application Planning",
      "Personal Statement & Essays",
      "Recommendation Letters",
      "Scholarships & Financial Aid",
      "FAFSA & Funding Basics",
      "College Interview Preparation",
      "Social Media & College Admission",
    ],
  },
  {
    id: "finance",
    number: "02",
    title: "Financial Literacy",
    shortTitle: "Finance",
    tagline: "Take control of your money.",
    description:
      "Learn practical financial skills including budgeting, saving, banking, credit, investing, taxes, and planning.",
    icon: "◈",
    lessons: [
      "Money Management Basics",
      "Budgeting",
      "Saving Money",
      "Banking Basics",
      "Credit & Credit Scores",
      "Loans & Interest",
      "Investing Basics",
      "Taxes & Financial Planning",
      "Building Your Financial Future",
    ],
  },
  {
    id: "health",
    number: "03",
    title: "Health & Wellness",
    shortTitle: "Wellness",
    tagline: "Build habits for a healthier life.",
    description:
      "Develop practical habits around nutrition, fitness, mental wellness, sleep, relationships, and digital wellbeing.",
    icon: "♡",
    lessons: [
      "Healthy Eating",
      "Physical Fitness",
      "Mental Wellness",
      "Stress Management",
      "Sleep & Recovery",
      "Healthy Relationships",
      "Personal Hygiene",
      "Digital Wellness",
      "Building Healthy Habits",
    ],
  },
];

export default function App() {
  const [progress, setProgress] = useState({
    college: 6,
    finance: 3,
    health: 0,
  });

  const [selectedCourse, setSelectedCourse] = useState(null);
  const [activeLesson, setActiveLesson] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [role, setRole] = useState("student");
  const [loggedIn, setLoggedIn] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const totalCompleted =
    progress.college + progress.finance + progress.health;

  const totalLessons = 27;

  const overallProgress = Math.round(
    (totalCompleted / totalLessons) * 100
  );

  const selected =
    COURSES.find((course) => course.id === selectedCourse) || null;

  const openCourses = () => {
    document
      .getElementById("courses")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const markComplete = () => {
    if (!selected || activeLesson === null) return;

    const currentProgress = progress[selected.id];

    if (activeLesson >= currentProgress) {
      setProgress((prev) => ({
        ...prev,
        [selected.id]: Math.min(currentProgress + 1, 9),
      }));
    }

    setActiveLesson(null);
  };

  const getCourseProgress = (id) => progress[id];

  return (
    <div className="elite-app">
      <style>{`

        /* =====================================================
           ELITECLASS — PREMIUM SINGLE PAGE
           ===================================================== */

        :root {
          --brand: #005a7a;
          --brand-dark: #003f57;
          --brand-deep: #002f43;
          --brand-light: #eaf6f8;
          --brand-soft: #f1fafb;

          --text: #14232b;
          --muted: #68777f;
          --border: #e5ecef;

          --white: #ffffff;
          --background: #f8fbfc;

          --green: #16866c;
          --orange: #c98129;

          --shadow-sm: 0 5px 20px rgba(0, 52, 70, .06);
          --shadow-md: 0 18px 50px rgba(0, 52, 70, .10);
          --shadow-lg: 0 30px 80px rgba(0, 52, 70, .15);
        }

        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          font-family:
            Inter,
            -apple-system,
            BlinkMacSystemFont,
            "Segoe UI",
            sans-serif;
          background: var(--background);
          color: var(--text);
        }

        button,
        input {
          font: inherit;
        }

        button {
          cursor: pointer;
        }

        a {
          color: inherit;
          text-decoration: none;
        }

        /* =====================================================
           NAVBAR
           ===================================================== */

        .navbar {
          height: 78px;
          padding: 0 6%;
          display: flex;
          align-items: center;
          justify-content: space-between;

          background: rgba(255,255,255,.94);
          backdrop-filter: blur(18px);

          border-bottom: 1px solid rgba(0,90,122,.09);

          position: sticky;
          top: 0;
          z-index: 1000;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 23px;
          font-weight: 800;
          letter-spacing: -.6px;
          color: var(--brand-dark);
        }

        .brand-symbol {
          width: 39px;
          height: 39px;
          border-radius: 11px;
          display: flex;
          align-items: center;
          justify-content: center;

          background: var(--brand);
          color: white;

          font-size: 20px;
          font-weight: 800;

          box-shadow:
            0 7px 18px rgba(0,90,122,.23);
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 32px;

          color: #63727a;
          font-size: 14px;
          font-weight: 600;
        }

        .nav-links a {
          transition: .2s ease;
        }

        .nav-links a:hover {
          color: var(--brand);
        }

        .nav-actions {
          display: flex;
          gap: 10px;
        }

        .outline-button,
        .brand-button {
          border-radius: 9px;
          padding: 11px 18px;
          font-weight: 700;
          font-size: 14px;
          transition: .2s ease;
        }

        .outline-button {
          border: 1px solid #dbe5e8;
          background: white;
          color: var(--brand-dark);
        }

        .brand-button {
          border: 1px solid var(--brand);
          background: var(--brand);
          color: white;

          box-shadow: 0 8px 20px rgba(0,90,122,.16);
        }

        .brand-button:hover {
          background: var(--brand-dark);
          border-color: var(--brand-dark);
          transform: translateY(-1px);
        }

        .outline-button:hover {
          border-color: var(--brand);
          color: var(--brand);
        }

        .menu-button {
          display: none;
          border: none;
          background: transparent;
          color: var(--brand);
          font-size: 28px;
        }

        /* =====================================================
           HERO
           ===================================================== */

        .hero {
          min-height: 670px;
          padding: 85px 6%;

          display: grid;
          grid-template-columns: 1.05fr .95fr;
          align-items: center;
          gap: 70px;

          background:
            radial-gradient(
              circle at 86% 18%,
              rgba(0,138,157,.10),
              transparent 30%
            ),
            linear-gradient(
              180deg,
              #ffffff 0%,
              #f5fafb 100%
            );

          position: relative;
          overflow: hidden;
        }

        .hero::after {
          content: "";
          position: absolute;
          width: 500px;
          height: 500px;
          border-radius: 50%;
          border: 1px solid rgba(0,90,122,.07);
          right: -230px;
          bottom: -230px;
        }

        .hero-content {
          position: relative;
          z-index: 2;
        }

        .eyebrow {
          color: var(--brand);
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          margin-bottom: 16px;
        }

        .hero h1 {
          max-width: 720px;

          font-size: clamp(45px, 5.2vw, 72px);
          line-height: 1.02;

          letter-spacing: -3.2px;

          margin-bottom: 25px;
        }

        .hero h1 span {
          color: var(--brand);
        }

        .hero-description {
          max-width: 610px;

          color: var(--muted);

          font-size: 18px;
          line-height: 1.75;

          margin-bottom: 32px;
        }

        .hero-actions {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        .hero-primary {
          padding: 14px 22px;
          border: none;
          border-radius: 10px;

          background: var(--brand);
          color: white;

          font-weight: 800;

          box-shadow:
            0 12px 25px rgba(0,90,122,.20);

          transition: .2s ease;
        }

        .hero-primary:hover {
          background: var(--brand-dark);
          transform: translateY(-2px);
        }

        .hero-secondary {
          padding: 14px 22px;
          border: 1px solid #dce6e9;
          border-radius: 10px;

          background: white;
          color: var(--brand-dark);

          font-weight: 700;
        }

        /* =====================================================
           HERO DASHBOARD
           ===================================================== */

        .learning-preview {
          position: relative;
          z-index: 2;

          background: white;
          border: 1px solid var(--border);
          border-radius: 25px;

          padding: 28px;

          box-shadow: var(--shadow-lg);
        }

        .preview-header {
          display: flex;
          align-items: center;
          justify-content: space-between;

          margin-bottom: 25px;
        }

        .preview-title {
          font-size: 18px;
          font-weight: 800;
        }

        .preview-small {
          color: var(--muted);
          font-size: 12px;
          margin-top: 5px;
        }

        .progress-ring {
          width: 72px;
          height: 72px;
          border-radius: 50%;

          display: flex;
          align-items: center;
          justify-content: center;

          background:
            conic-gradient(
              var(--brand)
              ${overallProgress * 3.6}deg,
              #e7eef0 0deg
            );

          position: relative;
        }

        .progress-ring::after {
          content: "";
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: white;
          position: absolute;
        }

        .progress-ring strong {
          position: relative;
          z-index: 2;
          font-size: 14px;
        }

        .preview-course {
          padding: 17px;
          border: 1px solid #e8eef0;
          border-radius: 15px;

          margin-bottom: 11px;

          background: #fbfdfe;
        }

        .preview-course-top {
          display: flex;
          justify-content: space-between;
          gap: 15px;
          margin-bottom: 10px;
        }

        .preview-course-name {
          font-weight: 700;
          font-size: 14px;
        }

        .preview-count {
          color: var(--muted);
          font-size: 12px;
        }

        .progress-bar {
          height: 6px;
          border-radius: 20px;
          overflow: hidden;
          background: #e6edef;
        }

        .progress-fill {
          height: 100%;
          border-radius: inherit;
          background: var(--brand);
          transition: width .4s ease;
        }

        /* =====================================================
           SECTIONS
           ===================================================== */

        .section {
          padding: 100px 6%;
        }

        .section-heading {
          max-width: 720px;
          margin-bottom: 42px;
        }

        .section-heading h2 {
          font-size: clamp(32px,4vw,45px);
          letter-spacing: -1.5px;
          line-height: 1.1;
          margin-bottom: 12px;
        }

        .section-heading p {
          color: var(--muted);
          line-height: 1.7;
          font-size: 16px;
        }

        /* =====================================================
           COURSE CARDS
           ===================================================== */

        .course-grid {
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 22px;
        }

        .course-card {
          background: white;
          border: 1px solid var(--border);
          border-radius: 21px;

          padding: 28px;

          position: relative;
          overflow: hidden;

          box-shadow: var(--shadow-sm);

          transition:
            transform .25s ease,
            box-shadow .25s ease,
            border-color .25s ease;
        }

        .course-card:hover {
          transform: translateY(-7px);
          box-shadow: var(--shadow-md);
          border-color: rgba(0,90,122,.20);
        }

        .course-number {
          color: #a0adb2;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1px;
          margin-bottom: 25px;
        }

        .course-icon {
          width: 55px;
          height: 55px;

          border-radius: 15px;

          display: flex;
          align-items: center;
          justify-content: center;

          background: var(--brand-light);
          color: var(--brand);

          font-size: 25px;
          font-weight: 800;

          margin-bottom: 21px;
        }

        .course-card h3 {
          font-size: 22px;
          letter-spacing: -.4px;
          margin-bottom: 9px;
        }

        .course-tagline {
          color: var(--brand);
          font-weight: 700;
          font-size: 13px;
          margin-bottom: 12px;
        }

        .course-description {
          min-height: 80px;
          color: var(--muted);
          font-size: 14px;
          line-height: 1.65;
        }

        .course-progress-row {
          display: flex;
          justify-content: space-between;
          margin-top: 22px;
          margin-bottom: 8px;

          font-size: 12px;
          font-weight: 700;
        }

        .course-progress-row span:last-child {
          color: var(--muted);
        }

        .course-open {
          width: 100%;
          margin-top: 20px;

          padding: 13px;

          border: 1px solid #dce8eb;
          border-radius: 10px;

          background: var(--brand-soft);
          color: var(--brand);

          font-weight: 800;

          transition: .2s ease;
        }

        .course-open:hover {
          background: var(--brand);
          color: white;
          border-color: var(--brand);
        }

        /* =====================================================
           JOURNEY
           ===================================================== */

        .journey-section {
          background: var(--brand-deep);
          color: white;
        }

        .journey-section .eyebrow {
          color: #7ed1db;
        }

        .journey-section .section-heading p {
          color: #b7c9ce;
        }

        .journey-grid {
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 18px;
        }

        .journey-card {
          padding: 29px;

          border: 1px solid rgba(255,255,255,.10);
          border-radius: 18px;

          background: rgba(255,255,255,.045);
        }

        .journey-number {
          color: #7ed1db;
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 1px;

          margin-bottom: 30px;
        }

        .journey-card h3 {
          font-size: 19px;
          margin-bottom: 11px;
        }

        .journey-card p {
          color: #adc0c6;
          font-size: 14px;
          line-height: 1.7;
        }

        /* =====================================================
           PROGRESS
           ===================================================== */

        .progress-section {
          background: #f4f9fa;
        }

        .progress-dashboard {
          background: white;
          border: 1px solid var(--border);
          border-radius: 23px;
          padding: 30px;

          box-shadow: var(--shadow-sm);
        }

        .dashboard-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 28px;
        }

        .dashboard-header h3 {
          font-size: 22px;
        }

        .overall-percent {
          font-size: 30px;
          font-weight: 800;
          color: var(--brand);
        }

        .dashboard-progress {
          height: 10px;
          background: #e5edef;
          border-radius: 20px;
          overflow: hidden;
          margin-bottom: 25px;
        }

        .stats {
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 14px;
        }

        .stat {
          border: 1px solid var(--border);
          border-radius: 14px;
          padding: 19px;
          background: #fbfdfe;
        }

        .stat strong {
          display: block;
          font-size: 28px;
          margin-bottom: 5px;
        }

        .stat span {
          color: var(--muted);
          font-size: 12px;
          font-weight: 600;
        }

        /* =====================================================
           ROLE SECTION
           ===================================================== */

        .role-section {
          padding: 70px 6%;
          background: white;
        }

        .role-grid {
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 18px;
        }

        .role-card {
          border: 1px solid var(--border);
          border-radius: 18px;
          padding: 25px;
          background: #fbfdfe;
        }

        .role-icon {
          font-size: 26px;
          color: var(--brand);
          margin-bottom: 17px;
        }

        .role-card h3 {
          margin-bottom: 8px;
        }

        .role-card p {
          color: var(--muted);
          font-size: 14px;
          line-height: 1.6;
        }

        /* =====================================================
           FOOTER
           ===================================================== */

        footer {
          background: #002936;
          color: white;
          padding: 60px 6% 30px;
        }

        .footer-main {
          display: flex;
          justify-content: space-between;
          gap: 40px;
          margin-bottom: 45px;
        }

        footer .brand {
          color: white;
        }

        footer .brand-symbol {
          background: white;
          color: var(--brand);
        }

        .footer-description {
          color: #a9bec4;
          max-width: 430px;
          margin-top: 15px;
          line-height: 1.7;
          font-size: 14px;
        }

        .footer-links {
          display: flex;
          gap: 25px;
          color: #b6c8cd;
          font-size: 13px;
        }

        .copyright {
          border-top: 1px solid rgba(255,255,255,.09);
          padding-top: 23px;
          color: #779198;
          font-size: 12px;
        }

        /* =====================================================
           OVERLAY / MODAL
           ===================================================== */

        .overlay {
          position: fixed;
          inset: 0;
          z-index: 2000;

          background: rgba(0,25,34,.62);
          backdrop-filter: blur(7px);

          display: flex;
          justify-content: center;
          align-items: center;

          padding: 20px;
        }

        .course-modal {
          width: min(760px,100%);
          max-height: 90vh;
          overflow-y: auto;

          background: white;

          border-radius: 24px;
          padding: 30px;

          box-shadow: var(--shadow-lg);
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 20px;
          margin-bottom: 25px;
        }

        .modal-header h2 {
          font-size: 28px;
          margin-top: 5px;
        }

        .modal-subtitle {
          color: var(--muted);
          margin-top: 8px;
          font-size: 14px;
        }

        .close {
          width: 38px;
          height: 38px;
          border: none;
          border-radius: 50%;

          background: #eef3f4;
          color: var(--brand-dark);

          font-size: 21px;
        }

        .lesson {
          display: flex;
          align-items: center;
          gap: 14px;

          padding: 15px;

          border: 1px solid var(--border);
          border-radius: 13px;

          margin-bottom: 9px;

          transition: .2s ease;
        }

        .lesson:hover {
          border-color: rgba(0,90,122,.25);
          background: var(--brand-soft);
        }

        .lesson-number {
          width: 34px;
          height: 34px;

          flex-shrink: 0;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 9px;

          background: var(--brand-light);
          color: var(--brand);

          font-size: 12px;
          font-weight: 800;
        }

        .lesson.completed .lesson-number {
          background: #e1f4ee;
          color: var(--green);
        }

        .lesson-name {
          flex: 1;
          font-weight: 700;
          font-size: 14px;
        }

        .lesson-status {
          color: var(--green);
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .5px;
        }

        .lesson-arrow {
          color: var(--brand);
          font-weight: 800;
        }

        /* =====================================================
           LOGIN
           ===================================================== */

        .login-modal {
          width: min(440px,100%);
          background: white;
          border-radius: 23px;
          padding: 30px;
          box-shadow: var(--shadow-lg);
        }

        .login-modal h2 {
          font-size: 28px;
          margin-bottom: 7px;
        }

        .login-description {
          color: var(--muted);
          font-size: 14px;
          line-height: 1.6;
          margin-bottom: 22px;
        }

        .roles {
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 8px;
          margin-bottom: 18px;
        }

        .role-button {
          border: 1px solid var(--border);
          background: white;
          border-radius: 10px;
          padding: 13px 6px;

          font-size: 12px;
          font-weight: 700;

          color: var(--muted);
        }

        .role-button.active {
          border-color: var(--brand);
          background: var(--brand-light);
          color: var(--brand);
        }

        .input {
          width: 100%;
          border: 1px solid #dbe5e8;
          border-radius: 10px;

          padding: 13px 14px;

          outline: none;

          margin-bottom: 11px;

          font-size: 14px;
        }

        .input:focus {
          border-color: var(--brand);
          box-shadow: 0 0 0 3px rgba(0,90,122,.08);
        }

        .login-submit {
          width: 100%;
          border: none;
          border-radius: 10px;

          padding: 14px;

          background: var(--brand);
          color: white;

          font-weight: 800;

          margin-top: 4px;
        }

        .login-submit:hover {
          background: var(--brand-dark);
        }

        /* =====================================================
           LOGGED-IN PANEL
           ===================================================== */

        .user-panel {
          padding: 24px 6%;
          background: var(--brand-soft);
          border-bottom: 1px solid #dcebed;
        }

        .user-panel-inner {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;

          background: white;
          border: 1px solid var(--border);

          border-radius: 17px;
          padding: 20px 23px;

          box-shadow: var(--shadow-sm);
        }

        .user-role {
          color: var(--brand);
          text-transform: uppercase;
          font-size: 10px;
          letter-spacing: 1.5px;
          font-weight: 800;
          margin-bottom: 5px;
        }

        .user-panel h3 {
          font-size: 19px;
        }

        .logout {
          border: 1px solid #dbe5e8;
          background: white;
          color: var(--brand-dark);
          border-radius: 9px;
          padding: 9px 14px;
          font-weight: 700;
        }

        /* =====================================================
           RESPONSIVE
           ===================================================== */

        @media (max-width: 1000px) {

          .hero {
            grid-template-columns: 1fr;
            gap: 45px;
          }

          .course-grid,
          .journey-grid,
          .role-grid {
            grid-template-columns: 1fr;
          }

          .nav-links {
            display: none;
          }

          .menu-button {
            display: block;
          }

          .nav-actions {
            display: none;
          }

          .mobile-open .nav-links {
            display: flex;

            position: absolute;
            top: 78px;
            left: 0;
            right: 0;

            padding: 24px 6%;

            background: white;

            border-bottom: 1px solid var(--border);

            flex-direction: column;
            align-items: flex-start;

            gap: 20px;
          }
        }

        @media (max-width: 650px) {

          .navbar {
            padding: 0 5%;
          }

          .hero {
            padding: 60px 5%;
          }

          .hero h1 {
            font-size: 44px;
            letter-spacing: -2px;
          }

          .hero-description {
            font-size: 16px;
          }

          .section {
            padding: 70px 5%;
          }

          .stats {
            grid-template-columns: 1fr;
          }

          .footer-main {
            flex-direction: column;
          }

          .footer-links {
            flex-wrap: wrap;
          }

          .course-modal,
          .login-modal {
            padding: 23px;
          }

          .lesson-status {
            display: none;
          }
        }

      `}</style>

      {/* =====================================================
          NAVBAR
          ===================================================== */}

      <header className={`navbar ${mobileMenu ? "mobile-open" : ""}`}>

        <div className="brand">
          <div className="brand-symbol">E</div>
          EliteClass
        </div>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#courses">Learning Paths</a>
          <a href="#journey">How It Works</a>
          <a href="#progress">Progress</a>
        </nav>

        <div className="nav-actions">

          {!loggedIn ? (
            <>
              <button
                className="outline-button"
                onClick={() => setShowLogin(true)}
              >
                Login
              </button>

              <button
                className="brand-button"
                onClick={() => setShowLogin(true)}
              >
                Get Started
              </button>
            </>
          ) : (
            <button
              className="outline-button"
              onClick={() => setLoggedIn(false)}
            >
              Logout
            </button>
          )}

        </div>

        <button
          className="menu-button"
          onClick={() => setMobileMenu(!mobileMenu)}
        >
          ☰
        </button>

      </header>

      {/* =====================================================
          USER PANEL
          ===================================================== */}

      {loggedIn && (
        <div className="user-panel">
          <div className="user-panel-inner">

            <div>
              <div className="user-role">
                {role} dashboard
              </div>

              <h3>
                {role === "student"
                  ? "Welcome back. Ready to learn?"
                  : role === "parent"
                  ? "Student Performance Overview"
                  : "Educator Learning Overview"}
              </h3>
            </div>

            <button
              className="logout"
              onClick={() => setLoggedIn(false)}
            >
              Sign out
            </button>

          </div>
        </div>
      )}

      {/* =====================================================
          HERO
          ===================================================== */}

      <main>

        <section className="hero" id="home">

          <div className="hero-content">

            <div className="eyebrow">
              A guided learning platform
            </div>

            <h1>
              Learn skills for
              <br />
              <span>the life ahead.</span>
            </h1>

            <p className="hero-description">
              EliteClass gives students a simple, guided path to
              prepare for college, understand money, and build
              healthier lives — one lesson at a time.
            </p>

            <div className="hero-actions">

              <button
                className="hero-primary"
                onClick={openCourses}
              >
                Start My Learning Journey →
              </button>

              <button
                className="hero-secondary"
                onClick={() =>
                  document
                    .getElementById("journey")
                    ?.scrollIntoView({
                      behavior: "smooth",
                    })
                }
              >
                See How It Works
              </button>

            </div>

          </div>

          {/* LEARNING PREVIEW */}

          <div className="learning-preview">

            <div className="preview-header">

              <div>
                <div className="eyebrow">
                  My Learning
                </div>

                <div className="preview-title">
                  Your journey at a glance
                </div>

                <div className="preview-small">
                  {totalCompleted} of {totalLessons} lessons
                  completed
                </div>
              </div>

              <div className="progress-ring">
                <strong>{overallProgress}%</strong>
              </div>

            </div>

            {COURSES.map((course) => (

              <div
                className="preview-course"
                key={course.id}
              >

                <div className="preview-course-top">

                  <span className="preview-course-name">
                    {course.icon} &nbsp;
                    {course.title}
                  </span>

                  <span className="preview-count">
                    {progress[course.id]}/9
                  </span>

                </div>

                <div className="progress-bar">

                  <div
                    className="progress-fill"
                    style={{
                      width: `${
                        (progress[course.id] / 9) * 100
                      }%`,
                    }}
                  />

                </div>

              </div>

            ))}

          </div>

        </section>

        {/* =====================================================
            LEARNING PATHS
            ===================================================== */}

        <section className="section" id="courses">

          <div className="section-heading">

            <div className="eyebrow">
              Your Learning Paths
            </div>

            <h2>
              Three paths.
              <br />
              One stronger future.
            </h2>

            <p>
              Choose a learning path and move through nine
              focused lessons designed to be practical,
              simple, and easy to complete.
            </p>

          </div>

          <div className="course-grid">

            {COURSES.map((course) => {

              const completed = progress[course.id];

              return (

                <article
                  className="course-card"
                  key={course.id}
                >

                  <div className="course-number">
                    {course.number}
                  </div>

                  <div className="course-icon">
                    {course.icon}
                  </div>

                  <h3>
                    {course.title}
                  </h3>

                  <div className="course-tagline">
                    {course.tagline}
                  </div>

                  <p className="course-description">
                    {course.description}
                  </p>

                  <div className="course-progress-row">

                    <span>
                      {completed} of 9 lessons
                    </span>

                    <span>
                      {Math.round(
                        (completed / 9) * 100
                      )}%
                    </span>

                  </div>

                  <div className="progress-bar">

                    <div
                      className="progress-fill"
                      style={{
                        width: `${
                          (completed / 9) * 100
                        }%`,
                      }}
                    />

                  </div>

                  <button
                    className="course-open"
                    onClick={() =>
                      setSelectedCourse(course.id)
                    }
                  >
                    {completed === 0
                      ? "Start Learning"
                      : completed === 9
                      ? "Review Course"
                      : "Continue Learning"}{" "}
                    →
                  </button>

                </article>

              );

            })}

          </div>

        </section>

        {/* =====================================================
            HOW IT WORKS
            ===================================================== */}

        <section
          className="section journey-section"
          id="journey"
        >

          <div className="section-heading">

            <div className="eyebrow">
              How EliteClass Works
            </div>

            <h2>
              Learning should feel simple.
            </h2>

            <p>
              No complicated course catalogues. No overwhelming
              dashboards. Just a clear path forward.
            </p>

          </div>

          <div className="journey-grid">

            <div className="journey-card">

              <div className="journey-number">
                STEP 01
              </div>

              <h3>
                Choose Your Path
              </h3>

              <p>
                Start with College Admission, Financial
                Literacy, or Health & Wellness.
              </p>

            </div>

            <div className="journey-card">

              <div className="journey-number">
                STEP 02
              </div>

              <h3>
                Learn One Lesson
              </h3>

              <p>
                Move through focused lessons without
                unnecessary complexity.
              </p>

            </div>

            <div className="journey-card">

              <div className="journey-number">
                STEP 03
              </div>

              <h3>
                Track Your Growth
              </h3>

              <p>
                See what you have completed, what remains,
                and how far you have come.
              </p>

            </div>

          </div>

        </section>

        {/* =====================================================
            PROGRESS
            ===================================================== */}

        <section
          className="section progress-section"
          id="progress"
        >

          <div className="section-heading">

            <div className="eyebrow">
              Your Progress
            </div>

            <h2>
              Everything important,
              <br />
              in one place.
            </h2>

            <p>
              Students can track their own learning while
              parents and educators can understand progress
              at a glance.
            </p>

          </div>

          <div className="progress-dashboard">

            <div className="dashboard-header">

              <div>
                <h3>
                  Overall Learning Progress
                </h3>
              </div>

              <div className="overall-percent">
                {overallProgress}%
              </div>

            </div>

            <div className="dashboard-progress">

              <div
                className="progress-fill"
                style={{
                  width: `${overallProgress}%`,
                }}
              />

            </div>

            <div className="stats">

              <div className="stat">
                <strong>
                  {totalCompleted}
                </strong>
                <span>
                  Lessons completed
                </span>
              </div>

              <div className="stat">
                <strong>
                  {totalLessons - totalCompleted}
                </strong>
                <span>
                  Lessons remaining
                </span>
              </div>

              <div className="stat">
                <strong>
                  {totalLessons}
                </strong>
                <span>
                  Total lessons
                </span>
              </div>

            </div>

          </div>

        </section>

        {/* =====================================================
            USERS
            ===================================================== */}

        <section className="role-section">

          <div className="section-heading">

            <div className="eyebrow">
              Built for everyone
            </div>

            <h2>
              One platform.
              <br />
              Three perspectives.
            </h2>

            <p>
              EliteClass connects students, parents, and
              educators around meaningful learning progress.
            </p>

          </div>

          <div className="role-grid">

            <div className="role-card">

              <div className="role-icon">
                🎓
              </div>

              <h3>
                Students
              </h3>

              <p>
                Start learning immediately, complete lessons,
                and track your personal progress.
              </p>

            </div>

            <div className="role-card">

              <div className="role-icon">
                ◉
              </div>

              <h3>
                Parents
              </h3>

              <p>
                Understand your child's learning progress,
                completed courses, and pending lessons.
              </p>

            </div>

            <div className="role-card">

              <div className="role-icon">
                ✦
              </div>

              <h3>
                Educators
              </h3>

              <p>
                Support students, monitor learning activity,
                and guide them through their learning journey.
              </p>

            </div>

          </div>

        </section>

      </main>

      {/* =====================================================
          FOOTER
          ===================================================== */}

      <footer>

        <div className="footer-main">

          <div>

            <div className="brand">

              <div className="brand-symbol">
                E
              </div>

              EliteClass

            </div>

            <p className="footer-description">
              A modern learning platform helping students
              prepare for college, money, health, and life.
            </p>

          </div>

          <div className="footer-links">

            <a href="#home">
              Home
            </a>

            <a href="#courses">
              Learning Paths
            </a>

            <a href="#journey">
              How It Works
            </a>

            <a href="#progress">
              Progress
            </a>

          </div>

        </div>

        <div className="copyright">
          © 2026 EliteClass. Learn with purpose.
        </div>

      </footer>

      {/* =====================================================
          COURSE MODAL
          ===================================================== */}

      {selected && (

        <div
          className="overlay"
          onClick={() => setSelectedCourse(null)}
        >

          <div
            className="course-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="modal-header">

              <div>

                <div className="eyebrow">
                  {selected.number} · Learning Path
                </div>

                <h2>
                  {selected.title}
                </h2>

                <p className="modal-subtitle">
                  {progress[selected.id]} of 9 lessons
                  completed
                </p>

              </div>

              <button
                className="close"
                onClick={() =>
                  setSelectedCourse(null)
                }
              >
                ×
              </button>

            </div>

            {selected.lessons.map(
              (lesson, index) => {

                const completed =
                  index < progress[selected.id];

                return (

                  <div
                    key={lesson}
                    className={`lesson ${
                      completed
                        ? "completed"
                        : ""
                    }`}
                    onClick={() => {

                      if (!completed) {
                        setActiveLesson(index);
                      }

                    }}
                  >

                    <div className="lesson-number">

                      {completed
                        ? "✓"
                        : index + 1}

                    </div>

                    <div className="lesson-name">
                      {lesson}
                    </div>

                    {completed ? (

                      <span className="lesson-status">
                        COMPLETED
                      </span>

                    ) : (

                      <span className="lesson-arrow">
                        →
                      </span>

                    )}

                  </div>

                );

              }
            )}

          </div>

        </div>

      )}

      {/* =====================================================
          LESSON
          ===================================================== */}

      {activeLesson !== null && selected && (

        <div className="overlay">

          <div className="login-modal">

            <div className="eyebrow">
              Lesson {activeLesson + 1} of 9
            </div>

            <h2>
              {selected.lessons[activeLesson]}
            </h2>

            <p className="login-description">
              Your lesson content will appear here. This
              section can later contain videos, reading
              material, activities, quizzes, and assessments.
            </p>

            <button
              className="login-submit"
              onClick={markComplete}
            >
              Complete Lesson ✓
            </button>

            <button
              className="outline-button"
              style={{
                width: "100%",
                marginTop: "10px",
              }}
              onClick={() =>
                setActiveLesson(null)
              }
            >
              Back to Learning Path
            </button>

          </div>

        </div>

      )}

      {/* =====================================================
          LOGIN
          ===================================================== */}

      {showLogin && (

        <div
          className="overlay"
          onClick={() => setShowLogin(false)}
        >

          <div
            className="login-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <div className="modal-header">

              <div>

                <div className="eyebrow">
                  Welcome to EliteClass
                </div>

                <h2>
                  Sign in
                </h2>

              </div>

              <button
                className="close"
                onClick={() =>
                  setShowLogin(false)
                }
              >
                ×
              </button>

            </div>

            <p className="login-description">
              Choose your role to enter your EliteClass
              experience.
            </p>

            <div className="roles">

              <button
                className={`role-button ${
                  role === "student"
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  setRole("student")
                }
              >
                🎓 Student
              </button>

              <button
                className={`role-button ${
                  role === "parent"
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  setRole("parent")
                }
              >
                Parent
              </button>

              <button
                className={`role-button ${
                  role === "educator"
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  setRole("educator")
                }
              >
                Educator
              </button>

            </div>

            <input
              className="input"
              type="email"
              placeholder="Email address"
            />

            <input
              className="input"
              type="password"
              placeholder="Password"
            />

            <button
              className="login-submit"
              onClick={() => {
                setLoggedIn(true);
                setShowLogin(false);
              }}
            >
              Continue as{" "}
              {role.charAt(0).toUpperCase() +
                role.slice(1)}
              {" →"}
            </button>

          </div>

        </div>

      )}

    </div>
  );
}