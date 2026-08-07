import React from "react";
import { useNavigate } from "react-router-dom";
import "./BackButton.css";

function BackButton() {
  const navigate = useNavigate();

  return (
    <button
      type="button"
      className="back-home-btn"
      onClick={() => navigate("/")}
      aria-label="Back to home page"
      title="Back to Home"
    >
      <svg
        className="back-home-icon"
        viewBox="0 0 24 24"
        width="20"
        height="20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M19 12H5" />
        <path d="M11 18l-6-6 6-6" />
      </svg>
      <span>Home</span>
    </button>
  );
}

export default BackButton;
