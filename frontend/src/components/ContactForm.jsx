// src/components/ContactForm.jsx
import React, { useState, forwardRef } from "react";
import { handleContactSubmit } from "../utils/handleContactSubmit";
import Toast from "./Toast";
import "../ContactForm.css";
export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState(null);

  const onChangeHandler = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmitHandler = async (e) => {
    const success = await handleContactSubmit(e, formData, setStatus);
    if (success) {
      setFormData({ name: "", email: "", phone: "", message: "" });
    }
  };

  return (
    <div
      id="contact"
      style={{
        width: "100%",
        padding: "10px 0",
        backgroundColor: "white",
        color: "black",
      }}
    >
      <div style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
        {/* Title */}
        <h2 style={{ textAlign: "center", marginBottom: "24px" }}>
          <span
            style={{
              border: "2px solid black",
              borderRadius: "12px",
              padding: "15px 40px",
              backgroundColor: "white",
              color: "black",
              display: "inline-block",
            }}
          >
            CONTACT
          </span>
        </h2>
        <p
          style={{
            marginTop: "40px",
            fontSize: "14px",
            lineHeight: "1.6",
            color: "#555",
          }}
        >
          Nulla in velit a metus rhoncus tempus. Nulla congue nulla vel sem
          varius finibus. Sed ornare sit amet lorem sed viverra. In vel urna
          quis libero viverra facilisis ut ac est.
        </p>

        {/* Form */}
        <form
          onSubmit={onSubmitHandler}
          style={{
            textAlign: "left",
            margin: "0 auto",
            maxWidth: "600px",
            marginTop: "50px",
            fontFamily: "'Roboto', Arial, sans-serif",
          }}
        >
          <div style={{ marginBottom: "20px" }}>
            <input
              type="text"
              name="name"
              placeholder="ENTER YOUR NAME*"
              value={formData.name}
              onChange={onChangeHandler}
              style={{
                width: "100%",
                border: "none",
                borderLeft: "5px solid black",
                borderBottom: "5px solid black",
                padding: "10px",
                background: "transparent",
                fontSize: "14px",
                outline: "none",
              }}
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <input
              type="email"
              name="email"
              placeholder="ENTER YOUR EMAIL*"
              value={formData.email}
              onChange={onChangeHandler}
              style={{
                width: "100%",
                border: "none",
                borderLeft: "5px solid black",
                borderBottom: "5px solid black",
                padding: "10px",
                background: "transparent",
                fontSize: "14px",
                marginTop: "20px",
                outline: "none",
              }}
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <input
              type="text"
              name="phone"
              placeholder="PHONE NUMBER"
              value={formData.phone}
              onChange={onChangeHandler}
              style={{
                width: "100%",
                border: "none",
                borderLeft: "5px solid black",
                borderBottom: "5px solid black",
                padding: "10px",
                marginTop: "20px",
                background: "transparent",
                fontSize: "14px",
                outline: "none",
              }}
            />
          </div>

          <div style={{ marginBottom: "30px" }}>
            <textarea
              name="message"
              placeholder="YOUR MESSAGE*"
              rows="4"
              value={formData.message}
              onChange={onChangeHandler}
              style={{
                width: "100%",
                border: "none",
                borderLeft: "5px solid black",
                borderBottom: "5px solid black",
                padding: "10px",
                marginTop: "20px",
                background: "transparent",
                fontSize: "14px",
                outline: "none",
                resize: "vertical",
              }}
            ></textarea>
          </div>

          {/* Submit */}
          <div style={{ textAlign: "center" }}>
            <button
              type="submit"
              style={{
                border: "none",
                marginBottom: "30px",
                background: "transparent",
                fontWeight: "bold",
                fontSize: "18px",
                cursor: "pointer",
                letterSpacing: "2px",
                position: "relative",
              }}
            >
              <span style={{ margin: "0 15px" }}>|</span>
              SUBMIT
              <span style={{ margin: "0 15px" }}>|</span>
            </button>
          </div>
          {status && (
            <Toast
              type={status.type}
              message={status.message}
              onClose={() => setStatus(null)}
            />
          )}
        </form>
      </div>
    </div>
  );
}
