import React from "react";
import { useNavigate } from "react-router-dom";
import "./NotFound.css";

function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="page-enter not-found">
      <div className="not-found-glow"></div>
      <h1 className="not-found-code animate-fade-up">404</h1>
      <p className="not-found-text animate-fade-up delay-1">
        Looks like this page wandered off the map.
      </p>
      <button
        className="not-found-btn animate-fade-up delay-2"
        onClick={() => navigate("/")}
      >
        <svg
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M19 12H5" />
          <path d="M11 18l-6-6 6-6" />
        </svg>
        Back to Home
      </button>
    </div>
  );
}

export default NotFound;
