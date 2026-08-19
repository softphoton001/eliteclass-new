import React, { useState } from "react";

const COURSES = [
  {
    id: "college",
    number: "01",
    title: "College Admission",
    shortTitle: "College",
    tagline: "Build your path to college.",
    description:
      "A guided journey through college discovery, applications, essays, scholarships, interviews, and funding.",
    icon: "🎓",
    accent: "teal",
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
      "Build practical money skills around budgeting, saving, banking, credit, investing, taxes, and financial planning.",
    icon: "₹",
    accent: "blue",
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
    accent: "green",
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

const FEATURES = [
  {
    number: "01",
    title: "Choose your path",
    text: "Pick the area that matters most to you and start with a clear learning path.",
    icon: "◎",
  },
  {
    number: "02",
    title: "Learn step by step",
    text: "Complete short, focused lessons without feeling overwhelmed by a huge course catalog.",
    icon: "↗",
  },
  {
    number: "03",
    title: "See your progress",
    text: "Know exactly what you've completed, what's next, and how close you are to your goals.",
    icon: "✓",
  },
];

const ROLES = [
  {
    title: "Students",
    icon: "🎓",
    text: "Follow a guided learning journey and build skills for college, money, health, and life.",
  },
  {
    title: "Parents",
    icon: "◉",
    text: "Get a simple view of learning progress, completed lessons, and areas that need attention.",
  },
  {
    title: "Educators",
    icon: "✦",
    text: "Support students with a clear picture of their learning journey and development.",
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

  const totalLessons = 27;

  const totalCompleted =
    progress.college +
    progress.finance +
    progress.health;

  const overallProgress = Math.round(
    (totalCompleted / totalLessons) * 100
  );

  const selected =
    COURSES.find((course) => course.id === selectedCourse) || null;

  const scrollToSection = (id) => {
    setMobileMenu(false);

    document
      .getElementById(id)
      ?.scrollIntoView({
        behavior: "smooth",
      });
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

  const getCoursePercentage = (id) =>
    Math.round((progress[id] / 9) * 100);

  return (
    <div className="elite-app">

      <style>{`

        /* =====================================================
           ELITECLASS — PREMIUM EDUCATION PLATFORM
           ===================================================== */

        :root {
          --primary: #00657f;
          --primary-dark: #00495e;
          --primary-deep: #002f3d;
          --primary-light: #e8f6f8;

          --text: #12242d;
          --text-soft: #52656e;
          --text-light: #74858c;

          --background: #f7fafb;
          --white: #ffffff;

          --border: #e3ebee;

          --green: #18866b;
          --green-soft: #e6f5ef;

          --blue: #4267a9;
          --blue-soft: #edf2fb;

          --orange: #c5822c;
          --orange-soft: #fbf1e4;

          --shadow-sm:
            0 4px 18px rgba(0, 43, 57, .055);

          --shadow-md:
            0 18px 45px rgba(0, 43, 57, .10);

          --shadow-lg:
            0 30px 90px rgba(0, 35, 47, .17);

          --radius-sm: 10px;
          --radius-md: 16px;
          --radius-lg: 24px;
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
          margin: 0;
          font-family:
            Inter,
            ui-sans-serif,
            -apple-system,
            BlinkMacSystemFont,
            "Segoe UI",
            sans-serif;

          background: var(--background);
          color: var(--text);

          -webkit-font-smoothing: antialiased;
        }

        button,
        input {
          font: inherit;
        }

        button {
          cursor: pointer;
        }

        a {
          text-decoration: none;
          color: inherit;
        }

        /* =====================================================
           NAVIGATION
           ===================================================== */

        .navbar {
          height: 76px;
          padding: 0 6%;

          display: flex;
          align-items: center;
          justify-content: space-between;

          position: sticky;
          top: 0;
          z-index: 1000;

          background: rgba(255,255,255,.93);
          backdrop-filter: blur(18px);

          border-bottom: 1px solid rgba(0,76,96,.08);
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 11px;

          font-size: 22px;
          font-weight: 850;
          letter-spacing: -.8px;

          color: var(--primary-dark);
        }

        .brand-symbol {
          width: 38px;
          height: 38px;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 11px;

          color: white;
          background:
            linear-gradient(
              145deg,
              #087f98,
              #004e66
            );

          font-size: 19px;
          font-weight: 900;

          box-shadow:
            0 8px 20px rgba(0,91,117,.20);
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 30px;

          color: var(--text-soft);

          font-size: 13px;
          font-weight: 700;
        }

        .nav-links a {
          position: relative;
          transition: .2s ease;
        }

        .nav-links a::after {
          content: "";
          position: absolute;

          left: 0;
          bottom: -8px;

          width: 0;
          height: 2px;

          border-radius: 20px;

          background: var(--primary);

          transition: .2s ease;
        }

        .nav-links a:hover {
          color: var(--primary);
        }

        .nav-links a:hover::after {
          width: 100%;
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: 9px;
        }

        .btn {
          border-radius: 10px;

          padding: 11px 17px;

          border: 1px solid transparent;

          font-size: 13px;
          font-weight: 800;

          transition:
            transform .2s ease,
            background .2s ease,
            border .2s ease;
        }

        .btn:hover {
          transform: translateY(-1px);
        }

        .btn-outline {
          color: var(--primary-dark);
          background: white;
          border-color: var(--border);
        }

        .btn-outline:hover {
          border-color: #b7d1d7;
          background: #fafdfe;
        }

        .btn-primary {
          color: white;
          background: var(--primary);

          box-shadow:
            0 8px 22px rgba(0,91,117,.17);
        }

        .btn-primary:hover {
          background: var(--primary-dark);
        }

        .menu-button {
          display: none;

          border: none;
          background: transparent;

          font-size: 25px;
          color: var(--primary-dark);
        }

        /* =====================================================
           HERO
           ===================================================== */

        .hero {
          min-height: 650px;

          padding:
            86px 6%
            96px;

          display: grid;
          grid-template-columns: 1.05fr .95fr;

          align-items: center;
          gap: 75px;

          position: relative;
          overflow: hidden;

          background:
            radial-gradient(
              circle at 82% 15%,
              rgba(12,139,158,.10),
              transparent 27%
            ),
            radial-gradient(
              circle at 10% 90%,
              rgba(54,143,155,.06),
              transparent 30%
            ),
            linear-gradient(
              180deg,
              #ffffff,
              #f3f9fa
            );
        }

        .hero::before {
          content: "";

          position: absolute;

          width: 580px;
          height: 580px;

          right: -330px;
          top: -280px;

          border-radius: 50%;

          border:
            1px solid
            rgba(0,101,127,.08);
        }

        .hero-content {
          position: relative;
          z-index: 2;
        }

        .eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;

          margin-bottom: 17px;

          color: var(--primary);

          font-size: 11px;
          font-weight: 900;

          letter-spacing: 1.7px;
          text-transform: uppercase;
        }

        .eyebrow::before {
          content: "";

          width: 22px;
          height: 2px;

          border-radius: 20px;

          background: var(--primary);
        }

        .hero h1 {
          max-width: 720px;

          margin-bottom: 24px;

          font-size:
            clamp(46px, 5.5vw, 73px);

          line-height: 1.01;

          letter-spacing: -4px;
          font-weight: 850;
        }

        .hero h1 span {
          color: var(--primary);
        }

        .hero-description {
          max-width: 610px;

          margin-bottom: 31px;

          color: var(--text-soft);

          font-size: 17px;
          line-height: 1.75;
        }

        .hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 11px;
        }

        .hero-primary {
          border: none;
          border-radius: 11px;

          padding: 15px 21px;

          color: white;
          background: var(--primary);

          font-size: 14px;
          font-weight: 850;

          box-shadow:
            0 13px 27px
            rgba(0,91,117,.20);

          transition: .2s ease;
        }

        .hero-primary:hover {
          background: var(--primary-dark);
          transform: translateY(-2px);
        }

        .hero-secondary {
          border: 1px solid var(--border);
          border-radius: 11px;

          padding: 15px 21px;

          color: var(--primary-dark);
          background: white;

          font-size: 14px;
          font-weight: 750;

          transition: .2s ease;
        }

        .hero-secondary:hover {
          border-color: #b9d1d6;
          transform: translateY(-1px);
        }

        /* =====================================================
           LEARNING PREVIEW
           ===================================================== */

        .learning-preview {
          position: relative;
          z-index: 2;

          padding: 27px;

          border:
            1px solid
            rgba(0,75,94,.10);

          border-radius: 25px;

          background:
            linear-gradient(
              145deg,
              rgba(255,255,255,.98),
              rgba(248,252,253,.98)
            );

          box-shadow: var(--shadow-lg);

          animation:
            floatingCard 5s ease-in-out infinite;
        }

        @keyframes floatingCard {

          0%,
          100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-7px);
          }

        }

        .preview-header {
          display: flex;
          justify-content: space-between;
          align-items: center;

          margin-bottom: 24px;
        }

        .preview-label {
          color: var(--text-light);

          font-size: 10px;
          font-weight: 900;

          letter-spacing: 1.3px;
          text-transform: uppercase;

          margin-bottom: 7px;
        }

        .preview-title {
          font-size: 18px;
          font-weight: 850;

          letter-spacing: -.3px;
        }

        .preview-small {
          color: var(--text-light);

          font-size: 12px;
          margin-top: 5px;
        }

        .progress-ring {
          width: 76px;
          height: 76px;

          display: flex;
          align-items: center;
          justify-content: center;

          position: relative;

          border-radius: 50%;

          background:
            conic-gradient(
              var(--primary)
              ${overallProgress * 3.6}deg,
              #e4ecee 0deg
            );

          box-shadow:
            0 8px 20px
            rgba(0,86,105,.08);
        }

        .progress-ring::after {
          content: "";

          position: absolute;

          width: 59px;
          height: 59px;

          border-radius: 50%;

          background: white;
        }

        .progress-ring strong {
          position: relative;
          z-index: 2;

          font-size: 14px;
          font-weight: 900;

          color: var(--primary-dark);
        }

        .preview-course {
          padding: 16px;

          margin-bottom: 10px;

          border:
            1px solid
            #e7edef;

          border-radius: 14px;

          background:
            rgba(255,255,255,.8);

          transition: .2s ease;
        }

        .preview-course:hover {
          transform: translateX(3px);
          border-color: #cfe1e5;
        }

        .preview-course-top {
          display: flex;
          justify-content: space-between;

          gap: 12px;

          margin-bottom: 10px;
        }

        .preview-course-name {
          font-size: 13px;
          font-weight: 750;
        }

        .preview-count {
          color: var(--text-light);

          font-size: 11px;
          font-weight: 700;
        }

        .progress-bar {
          height: 6px;

          overflow: hidden;

          border-radius: 20px;

          background: #e6edef;
        }

        .progress-fill {
          height: 100%;

          border-radius: inherit;

          background:
            linear-gradient(
              90deg,
              #00657f,
              #168fa3
            );

          transition:
            width .5s cubic-bezier(.22,1,.36,1);
        }

        /* =====================================================
           GENERAL SECTION
           ===================================================== */

        .section {
          padding: 100px 6%;
        }

        .section-heading {
          max-width: 720px;

          margin-bottom: 43px;
        }

        .section-heading h2 {
          margin-bottom: 14px;

          font-size:
            clamp(34px, 4vw, 48px);

          line-height: 1.08;

          letter-spacing: -2px;
          font-weight: 850;
        }

        .section-heading p {
          color: var(--text-soft);

          font-size: 16px;
          line-height: 1.75;
        }

        /* =====================================================
           COURSES
           ===================================================== */

        .course-grid {
          display: grid;
          grid-template-columns:
            repeat(3, 1fr);

          gap: 20px;
        }

        .course-card {
          padding: 27px;

          position: relative;
          overflow: hidden;

          border:
            1px solid
            var(--border);

          border-radius: 22px;

          background: white;

          box-shadow: var(--shadow-sm);

          transition:
            transform .25s ease,
            box-shadow .25s ease,
            border .25s ease;
        }

        .course-card::before {
          content: "";

          position: absolute;

          left: 0;
          top: 0;

          width: 100%;
          height: 3px;

          background:
            linear-gradient(
              90deg,
              var(--primary),
              transparent
            );

          opacity: .8;
        }

        .course-card:hover {
          transform: translateY(-7px);

          border-color:
            rgba(0,101,127,.18);

          box-shadow: var(--shadow-md);
        }

        .course-number {
          color: #9aa9ae;

          font-size: 11px;
          font-weight: 900;

          letter-spacing: 1.5px;

          margin-bottom: 23px;
        }

        .course-icon {
          width: 57px;
          height: 57px;

          display: flex;
          align-items: center;
          justify-content: center;

          margin-bottom: 20px;

          border-radius: 16px;

          color: var(--primary);
          background: var(--primary-light);

          font-size: 24px;
          font-weight: 850;
        }

        .course-card:nth-child(2) .course-icon {
          color: var(--blue);
          background: var(--blue-soft);
        }

        .course-card:nth-child(3) .course-icon {
          color: var(--green);
          background: var(--green-soft);
        }

        .course-card h3 {
          margin-bottom: 8px;

          font-size: 21px;
          font-weight: 850;

          letter-spacing: -.5px;
        }

        .course-tagline {
          margin-bottom: 12px;

          color: var(--primary);

          font-size: 12px;
          font-weight: 800;
        }

        .course-description {
          min-height: 79px;

          color: var(--text-soft);

          font-size: 13px;
          line-height: 1.7;
        }

        .course-progress-row {
          display: flex;
          justify-content: space-between;

          margin-top: 22px;
          margin-bottom: 8px;

          font-size: 11px;
          font-weight: 800;
        }

        .course-progress-row span:last-child {
          color: var(--primary);
        }

        .course-open {
          width: 100%;

          margin-top: 20px;

          padding: 13px;

          border:
            1px solid
            #d8e6e9;

          border-radius: 10px;

          color: var(--primary);

          background:
            #f3fafb;

          font-size: 13px;
          font-weight: 850;

          transition: .2s ease;
        }

        .course-open:hover {
          color: white;
          background: var(--primary);
          border-color: var(--primary);
        }

        /* =====================================================
           HOW IT WORKS
           ===================================================== */

        .journey-section {
          position: relative;
          overflow: hidden;

          color: white;

          background:
            radial-gradient(
              circle at 85% 20%,
              rgba(40,151,165,.15),
              transparent 25%
            ),
            var(--primary-deep);
        }

        .journey-section::after {
          content: "";

          position: absolute;

          width: 430px;
          height: 430px;

          right: -240px;
          bottom: -260px;

          border-radius: 50%;

          border:
            1px solid
            rgba(255,255,255,.07);
        }

        .journey-section .section-heading,
        .journey-grid {
          position: relative;
          z-index: 2;
        }

        .journey-section .eyebrow {
          color: #72c8d5;
        }

        .journey-section .eyebrow::before {
          background: #72c8d5;
        }

        .journey-section .section-heading p {
          color: #a9c0c7;
        }

        .journey-grid {
          display: grid;

          grid-template-columns:
            repeat(3, 1fr);

          gap: 15px;
        }

        .journey-card {
          padding: 28px;

          border:
            1px solid
            rgba(255,255,255,.10);

          border-radius: 18px;

          background:
            rgba(255,255,255,.045);

          transition: .25s ease;
        }

        .journey-card:hover {
          transform: translateY(-5px);

          background:
            rgba(255,255,255,.07);

          border-color:
            rgba(255,255,255,.18);
        }

        .journey-number {
          display: flex;
          align-items: center;
          justify-content: space-between;

          margin-bottom: 35px;

          color: #72c8d5;

          font-size: 11px;
          font-weight: 900;

          letter-spacing: 1.4px;
        }

        .journey-icon {
          font-size: 20px;
        }

        .journey-card h3 {
          margin-bottom: 10px;

          font-size: 18px;
          font-weight: 800;
        }

        .journey-card p {
          color: #a9c0c7;

          font-size: 13px;
          line-height: 1.7;
        }

        /* =====================================================
           PROGRESS
           ===================================================== */

        .progress-section {
          background: #f3f8f9;
        }

        .progress-dashboard {
          padding: 30px;

          border:
            1px solid
            var(--border);

          border-radius: 23px;

          background: white;

          box-shadow: var(--shadow-sm);
        }

        .dashboard-header {
          display: flex;
          justify-content: space-between;
          align-items: center;

          gap: 20px;

          margin-bottom: 25px;
        }

        .dashboard-label {
          color: var(--text-light);

          font-size: 10px;
          font-weight: 900;

          letter-spacing: 1.3px;
          text-transform: uppercase;

          margin-bottom: 5px;
        }

        .dashboard-header h3 {
          font-size: 20px;
          font-weight: 850;
        }

        .overall-percent {
          color: var(--primary);

          font-size: 31px;
          font-weight: 900;

          letter-spacing: -1px;
        }

        .dashboard-progress {
          height: 11px;

          overflow: hidden;

          margin-bottom: 26px;

          border-radius: 20px;

          background: #e6edef;
        }

        .stats {
          display: grid;

          grid-template-columns:
            repeat(3, 1fr);

          gap: 13px;
        }

        .stat {
          padding: 20px;

          border:
            1px solid
            var(--border);

          border-radius: 14px;

          background: #fbfdfe;
        }

        .stat strong {
          display: block;

          margin-bottom: 4px;

          color: var(--text);

          font-size: 27px;
          font-weight: 900;
        }

        .stat span {
          color: var(--text-light);

          font-size: 11px;
          font-weight: 700;
        }

        /* =====================================================
           ROLES
           ===================================================== */

        .role-section {
          padding: 100px 6%;

          background: white;
        }

        .role-grid {
          display: grid;

          grid-template-columns:
            repeat(3, 1fr);

          gap: 18px;
        }

        .role-card {
          padding: 26px;

          border:
            1px solid
            var(--border);

          border-radius: 18px;

          background:
            linear-gradient(
              145deg,
              #ffffff,
              #f8fbfc
            );

          transition: .25s ease;
        }

        .role-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-md);
        }

        .role-icon {
          width: 48px;
          height: 48px;

          display: flex;
          align-items: center;
          justify-content: center;

          margin-bottom: 17px;

          border-radius: 14px;

          background: var(--primary-light);

          font-size: 21px;
        }

        .role-card h3 {
          margin-bottom: 8px;

          font-size: 18px;
          font-weight: 850;
        }

        .role-card p {
          color: var(--text-soft);

          font-size: 13px;
          line-height: 1.7;
        }

        /* =====================================================
           CTA
           ===================================================== */

        .cta-section {
          padding: 75px 6%;

          background:
            linear-gradient(
              135deg,
              #eaf6f8,
              #f6fbfc
            );
        }

        .cta-box {
          display: flex;

          justify-content: space-between;
          align-items: center;

          gap: 35px;

          padding: 38px;

          border:
            1px solid
            #d6e8eb;

          border-radius: 24px;

          background: white;

          box-shadow: var(--shadow-sm);
        }

        .cta-box h2 {
          margin-bottom: 8px;

          font-size: 27px;
          letter-spacing: -.9px;
        }

        .cta-box p {
          color: var(--text-soft);

          font-size: 14px;
          line-height: 1.6;
        }

        /* =====================================================
           FOOTER
           ===================================================== */

        footer {
          padding: 60px 6% 28px;

          color: white;

          background:
            linear-gradient(
              145deg,
              #002b37,
              #00232d
            );
        }

        .footer-main {
          display: flex;

          justify-content: space-between;

          gap: 45px;

          margin-bottom: 45px;
        }

        footer .brand {
          color: white;
        }

        footer .brand-symbol {
          color: var(--primary);
          background: white;
        }

        .footer-description {
          max-width: 410px;

          margin-top: 14px;

          color: #9db4ba;

          font-size: 13px;
          line-height: 1.7;
        }

        .footer-links {
          display: flex;

          gap: 24px;

          color: #afc2c7;

          font-size: 12px;
          font-weight: 650;
        }

        .footer-links a:hover {
          color: white;
        }

        .copyright {
          padding-top: 23px;

          border-top:
            1px solid
            rgba(255,255,255,.08);

          color: #6f8990;

          font-size: 11px;
        }

        /* =====================================================
           USER PANEL
           ===================================================== */

        .user-panel {
          padding: 20px 6%;

          background:
            #edf7f8;

          border-bottom:
            1px solid
            #dcebed;
        }

        .user-panel-inner {
          display: flex;

          align-items: center;
          justify-content: space-between;

          gap: 20px;

          padding: 18px 22px;

          border:
            1px solid
            var(--border);

          border-radius: 16px;

          background: white;

          box-shadow: var(--shadow-sm);
        }

        .user-role {
          margin-bottom: 4px;

          color: var(--primary);

          font-size: 9px;
          font-weight: 900;

          letter-spacing: 1.4px;
          text-transform: uppercase;
        }

        .user-panel h3 {
          font-size: 17px;
          font-weight: 800;
        }

        /* =====================================================
           MODAL
           ===================================================== */

        .overlay {
          position: fixed;
          inset: 0;

          z-index: 3000;

          display: flex;
          align-items: center;
          justify-content: center;

          padding: 20px;

          background:
            rgba(0,26,35,.68);

          backdrop-filter: blur(8px);
        }

        .course-modal,
        .login-modal {
          width: min(760px, 100%);
          max-height: 90vh;

          overflow-y: auto;

          padding: 30px;

          border-radius: 24px;

          background: white;

          box-shadow: var(--shadow-lg);

          animation:
            modalIn .22s ease;
        }

        .login-modal {
          width: min(450px, 100%);
        }

        @keyframes modalIn {
          from {
            opacity: 0;
            transform: translateY(12px) scale(.98);
          }

          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .modal-header {
          display: flex;

          align-items: flex-start;
          justify-content: space-between;

          gap: 20px;

          margin-bottom: 24px;
        }

        .modal-header h2 {
          margin-top: 4px;

          font-size: 27px;
          font-weight: 850;

          letter-spacing: -.8px;
        }

        .modal-subtitle {
          margin-top: 7px;

          color: var(--text-light);

          font-size: 13px;
        }

        .close {
          width: 37px;
          height: 37px;

          flex-shrink: 0;

          border: none;
          border-radius: 50%;

          color: var(--primary-dark);
          background: #edf3f4;

          font-size: 20px;

          transition: .2s ease;
        }

        .close:hover {
          background: #dfecee;
          transform: rotate(5deg);
        }

        /* =====================================================
           LESSONS
           ===================================================== */

        .lesson {
          display: flex;
          align-items: center;

          gap: 13px;

          padding: 14px;

          margin-bottom: 8px;

          border:
            1px solid
            var(--border);

          border-radius: 13px;

          background: white;

          transition: .2s ease;
        }

        .lesson:hover {
          border-color: #c8dfe3;

          background: #f7fbfc;

          transform: translateX(2px);
        }

        .lesson-number {
          width: 34px;
          height: 34px;

          flex-shrink: 0;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 9px;

          color: var(--primary);

          background: var(--primary-light);

          font-size: 11px;
          font-weight: 900;
        }

        .lesson.completed .lesson-number {
          color: var(--green);
          background: var(--green-soft);
        }

        .lesson-name {
          flex: 1;

          font-size: 13px;
          font-weight: 750;
        }

        .lesson-status {
          color: var(--green);

          font-size: 9px;
          font-weight: 900;

          letter-spacing: .8px;
        }

        .lesson-arrow {
          color: var(--primary);

          font-size: 16px;
          font-weight: 900;
        }

        /* =====================================================
           LOGIN
           ===================================================== */

        .login-title {
          margin-bottom: 7px;

          font-size: 28px;
          font-weight: 850;
        }

        .login-description {
          margin-bottom: 21px;

          color: var(--text-soft);

          font-size: 13px;
          line-height: 1.65;
        }

        .roles {
          display: grid;

          grid-template-columns:
            repeat(3, 1fr);

          gap: 7px;

          margin-bottom: 17px;
        }

        .role-button {
          padding: 12px 5px;

          border:
            1px solid
            var(--border);

          border-radius: 10px;

          color: var(--text-soft);
          background: white;

          font-size: 11px;
          font-weight: 800;

          transition: .2s ease;
        }

        .role-button:hover {
          border-color: #bdd4d9;
        }

        .role-button.active {
          color: var(--primary);

          border-color:
            #9bcbd2;

          background:
            var(--primary-light);
        }

        .input {
          width: 100%;

          padding: 13px 14px;

          margin-bottom: 10px;

          outline: none;

          border:
            1px solid
            #d9e4e7;

          border-radius: 10px;

          color: var(--text);

          background: white;

          font-size: 13px;

          transition: .2s ease;
        }

        .input:focus {
          border-color: var(--primary);

          box-shadow:
            0 0 0 3px
            rgba(0,101,127,.08);
        }

        .login-submit {
          width: 100%;

          margin-top: 4px;

          padding: 14px;

          border: none;
          border-radius: 10px;

          color: white;
          background: var(--primary);

          font-size: 13px;
          font-weight: 850;

          transition: .2s ease;
        }

        .login-submit:hover {
          background: var(--primary-dark);
        }

        /* =====================================================
           RESPONSIVE
           ===================================================== */

        @media (max-width: 1050px) {

          .hero {
            grid-template-columns: 1fr;

            gap: 45px;
          }

          .learning-preview {
            max-width: 650px;
          }

          .course-grid,
          .journey-grid,
          .role-grid {
            grid-template-columns: 1fr;
          }

          .course-card {
            max-width: 700px;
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

            top: 76px;
            left: 0;
            right: 0;

            padding: 24px 6%;

            flex-direction: column;
            align-items: flex-start;

            gap: 19px;

            background: white;

            border-bottom:
              1px solid
              var(--border);

            box-shadow:
              0 15px 30px
              rgba(0,30,40,.07);
          }

        }

        @media (max-width: 650px) {

          .navbar {
            padding: 0 5%;
          }

          .hero {
            padding:
              60px 5%
              65px;
          }

          .hero h1 {
            font-size: 45px;
            letter-spacing: -2.7px;
          }

          .hero-description {
            font-size: 15px;
          }

          .section,
          .role-section {
            padding:
              70px 5%;
          }

          .section-heading h2 {
            letter-spacing: -1.2px;
          }

          .learning-preview {
            padding: 20px;
            border-radius: 20px;
          }

          .progress-ring {
            width: 65px;
            height: 65px;
          }

          .progress-ring::after {
            width: 50px;
            height: 50px;
          }

          .stats {
            grid-template-columns: 1fr;
          }

          .dashboard-header {
            align-items: flex-start;
          }

          .overall-percent {
            font-size: 26px;
          }

          .cta-box {
            flex-direction: column;
            align-items: flex-start;

            padding: 27px;
          }

          .footer-main {
            flex-direction: column;
          }

          .footer-links {
            flex-wrap: wrap;
          }

          .course-modal,
          .login-modal {
            padding: 22px;
            border-radius: 20px;
          }

          .lesson-status {
            display: none;
          }

        }

      `}</style>

      {/* =====================================================
          NAVBAR
          ===================================================== */}

      <header
        className={`navbar ${
          mobileMenu ? "mobile-open" : ""
        }`}
      >

        <div className="brand">
          <div className="brand-symbol">E</div>
          EliteClass
        </div>

        <nav className="nav-links">

          <a
            href="#home"
            onClick={() => setMobileMenu(false)}
          >
            Home
          </a>

          <a
            href="#courses"
            onClick={() => setMobileMenu(false)}
          >
            Learning Paths
          </a>

          <a
            href="#journey"
            onClick={() => setMobileMenu(false)}
          >
            How It Works
          </a>

          <a
            href="#progress"
            onClick={() => setMobileMenu(false)}
          >
            Progress
          </a>

        </nav>

        <div className="nav-actions">

          {!loggedIn ? (
            <>
              <button
                className="btn btn-outline"
                onClick={() => setShowLogin(true)}
              >
                Sign in
              </button>

              <button
                className="btn btn-primary"
                onClick={() => setShowLogin(true)}
              >
                Get Started
              </button>
            </>
          ) : (
            <button
              className="btn btn-outline"
              onClick={() => setLoggedIn(false)}
            >
              Sign out
            </button>
          )}

        </div>

        <button
          className="menu-button"
          aria-label="Open navigation"
          onClick={() =>
            setMobileMenu(!mobileMenu)
          }
        >
          {mobileMenu ? "×" : "☰"}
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
                  ? "Welcome back. Keep moving forward."
                  : role === "parent"
                  ? "Student performance overview"
                  : "Educator learning overview"}

              </h3>

            </div>

            <button
              className="btn btn-outline"
              onClick={() =>
                setLoggedIn(false)
              }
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

        <section
          className="hero"
          id="home"
        >

          <div className="hero-content">

            <div className="eyebrow">
              A guided learning platform
            </div>

            <h1>
              Skills for
              <br />
              <span>the life ahead.</span>
            </h1>

            <p className="hero-description">
              EliteClass gives students a clear,
              practical path to prepare for college,
              understand money, and build healthier
              lives — one meaningful lesson at a time.
            </p>

            <div className="hero-actions">

              <button
                className="hero-primary"
                onClick={() =>
                  scrollToSection("courses")
                }
              >
                Start My Learning Journey →
              </button>

              <button
                className="hero-secondary"
                onClick={() =>
                  scrollToSection("journey")
                }
              >
                Explore How It Works
              </button>

            </div>

          </div>

          {/* LEARNING PREVIEW */}

          <div className="learning-preview">

            <div className="preview-header">

              <div>

                <div className="preview-label">
                  My learning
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
                <strong>
                  {overallProgress}%
                </strong>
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
                      width:
                        `${getCoursePercentage(course.id)}%`,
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

        <section
          className="section"
          id="courses"
        >

          <div className="section-heading">

            <div className="eyebrow">
              Your learning paths
            </div>

            <h2>
              Three paths.
              <br />
              One stronger future.
            </h2>

            <p>
              Practical learning designed around the
              decisions and skills students need beyond
              the classroom.
            </p>

          </div>

          <div className="course-grid">

            {COURSES.map((course) => {

              const completed =
                progress[course.id];

              const percentage =
                getCoursePercentage(course.id);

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
                      {percentage}%
                    </span>

                  </div>

                  <div className="progress-bar">

                    <div
                      className="progress-fill"
                      style={{
                        width:
                          `${percentage}%`,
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
                      : "Continue Learning"}

                    {" →"}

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
              How EliteClass works
            </div>

            <h2>
              Learning should feel simple.
            </h2>

            <p>
              No overwhelming course catalogues.
              No confusing dashboards. Just a clear
              path forward.
            </p>

          </div>

          <div className="journey-grid">

            {FEATURES.map((feature) => (

              <div
                className="journey-card"
                key={feature.number}
              >

                <div className="journey-number">

                  <span>
                    STEP {feature.number}
                  </span>

                  <span className="journey-icon">
                    {feature.icon}
                  </span>

                </div>

                <h3>
                  {feature.title}
                </h3>

                <p>
                  {feature.text}
                </p>

              </div>

            ))}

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
              Your progress
            </div>

            <h2>
              Everything important,
              <br />
              in one place.
            </h2>

            <p>
              Students can see their journey while
              parents and educators can understand
              progress at a glance.
            </p>

          </div>

          <div className="progress-dashboard">

            <div className="dashboard-header">

              <div>

                <div className="dashboard-label">
                  Learning overview
                </div>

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
                  width:
                    `${overallProgress}%`,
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
              EliteClass connects students, parents,
              and educators around meaningful learning
              progress.
            </p>

          </div>

          <div className="role-grid">

            {ROLES.map((item) => (

              <div
                className="role-card"
                key={item.title}
              >

                <div className="role-icon">
                  {item.icon}
                </div>

                <h3>
                  {item.title}
                </h3>

                <p>
                  {item.text}
                </p>

              </div>

            ))}

          </div>

        </section>

        {/* =====================================================
            CTA
            ===================================================== */}

        <section className="cta-section">

          <div className="cta-box">

            <div>

              <h2>
                Ready to start your journey?
              </h2>

              <p>
                Choose a learning path and take
                your first step today.
              </p>

            </div>

            <button
              className="btn btn-primary"
              onClick={() =>
                scrollToSection("courses")
              }
            >
              Explore Learning Paths →
            </button>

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
              A modern learning platform helping
              students prepare for college, money,
              health, and life.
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
          onClick={() =>
            setSelectedCourse(null)
          }
        >

          <div
            className="course-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <div className="modal-header">

              <div>

                <div className="eyebrow">
                  {selected.number} · Learning path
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
                aria-label="Close"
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
                  index <
                  progress[selected.id];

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
          LESSON MODAL
          ===================================================== */}

      {activeLesson !== null &&
        selected && (

          <div className="overlay">

            <div className="login-modal">

              <div className="eyebrow">
                Lesson {activeLesson + 1} of 9
              </div>

              <h2 className="login-title">
                {selected.lessons[activeLesson]}
              </h2>

              <p className="login-description">
                Your lesson content will appear
                here. This space can later include
                videos, reading material, activities,
                quizzes, and assessments.
              </p>

              <button
                className="login-submit"
                onClick={markComplete}
              >
                Complete Lesson ✓
              </button>

              <button
                className="btn btn-outline"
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
          LOGIN MODAL
          ===================================================== */}

      {showLogin && (

        <div
          className="overlay"
          onClick={() =>
            setShowLogin(false)
          }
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

                <h2 className="login-title">
                  Sign in
                </h2>

              </div>

              <button
                className="close"
                aria-label="Close"
                onClick={() =>
                  setShowLogin(false)
                }
              >
                ×
              </button>

            </div>

            <p className="login-description">
              Select your role to continue to
              your EliteClass experience.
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
                ◉ Parent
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
                ✦ Educator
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