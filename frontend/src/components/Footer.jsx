import React from "react";
import { FaFacebookF, FaLinkedinIn, FaInstagram, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  const handleBackToTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth", // cuộn mượt
    });
  };

  return (
    <footer
      style={{
        backgroundColor: "#111",
        color: "#fff",
        padding: "40px 20px",
        textAlign: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Back to top */}
      <div style={{ marginBottom: "20px" }}>
        <a
          href="#top"
          onClick={handleBackToTop}
          style={{
            textDecoration: "none",
            color: "#fff",
            fontSize: "12px",
            letterSpacing: "2px",
            cursor: "pointer",
          }}
        >
          ↑ <br />
          BACK TO TOP
        </a>
      </div>

      {/* Social icons */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          marginBottom: "20px",
        }}
      >
        <a href="#" style={{ color: "#fff", fontSize: "18px" }}>
          <FaFacebookF />
        </a>
        <a href="#" style={{ color: "#fff", fontSize: "18px" }}>
          <FaLinkedinIn />
        </a>
        <a href="#" style={{ color: "#fff", fontSize: "18px" }}>
          <FaInstagram />
        </a>
        <a href="#" style={{ color: "#fff", fontSize: "18px" }}>
          <FaEnvelope />
        </a>
      </div>

      {/* Copyright */}
      <p style={{ fontSize: "12px", color: "#aaa" }}>
        ©2025 Do Nguyen Quoc Bao. All Rights Reserved.
      </p>
    </footer>
  );
}
