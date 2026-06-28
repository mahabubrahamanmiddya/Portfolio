import React, { useState, useRef } from "react";
import { useMagnetic } from "../hooks/useMagnetic";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [focused, setFocused] = useState({ name: false, email: false, message: false });
  const [submitted, setSubmitted] = useState(false);

  // Magnetic refs for buttons
  const submitRef = useMagnetic(0.25);
  const whatsappRef = useMagnetic(0.3);
  const githubRef = useMagnetic(0.3);
  const linkedinRef = useMagnetic(0.3);
  const emailRef = useMagnetic(0.3);

  const handleFocus = (field) => setFocused((prev) => ({ ...prev, [field]: true }));
  const handleBlur = (field) => {
    if (!form[field]) {
      setFocused((prev) => ({ ...prev, [field]: false }));
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: "", email: "", message: "" });
      setFocused({ name: false, email: false, message: false });
    }, 3000);
  };

  return (
    <section
      id="contact"
      className="notebook-paper"
      style={{
        minHeight: "100vh",
        padding: "120px 20px 80px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: "60px",
          width: "100%",
          maxWidth: "1050px",
          alignItems: "stretch",
          zIndex: 2,
        }}
        className="flex-col-mobile"
      >
        {/* Left Side: Call to action title & social links */}
        <div
          style={{
            flex: 1.1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <h2
              style={{
                fontSize: "clamp(2.5rem, 5vw, 4.2rem)",
                fontWeight: 800,
                lineHeight: 1.05,
                textTransform: "uppercase",
                display: "flex",
                flexDirection: "column",
                fontFamily: "var(--font-sans)",
                marginBottom: "35px",
              }}
            >
              <span style={{ color: "white" }}>LET'S BUILD</span>
              <span style={{ color: "var(--color-accent)", fontFamily: "var(--font-handwritten)" }}>SOMETHING</span>
              <span style={{ color: "var(--color-secondary)" }}>AWESOME</span>
            </h2>

            <p
              style={{
                fontFamily: "var(--font-handwritten)",
                fontSize: "1.45rem",
                color: "var(--color-text-muted)",
                lineHeight: 1.6,
                maxWidth: "400px",
                marginBottom: "40px",
              }}
            >
              Have a web experiment, design mockup, or freelance gig you want to bring to life? Shoot me a message!
            </p>
          </div>

          {/* Social Shortcut Buttons */}
          <div>
            <h4
              style={{
                fontFamily: "var(--font-code)",
                color: "var(--color-accent)",
                fontSize: "0.9rem",
                marginBottom: "15px",
                textTransform: "uppercase",
              }}
            >
              // Connect elsewhere
            </h4>
            <div
              style={{
                display: "flex",
                gap: "12px",
                flexWrap: "wrap",
              }}
            >
              {[
                { label: "WhatsApp", url: "https://wa.me/1234567890", ref: whatsappRef, color: "#10B981" },
                { label: "GitHub", url: "https://github.com", ref: githubRef, color: "#F3F4F6" },
                { label: "LinkedIn", url: "https://linkedin.com", ref: linkedinRef, color: "#0A66C2" },
                { label: "Email", url: "mailto:mahabub@example.com", ref: emailRef, color: "#EF4444" }
              ].map((social, idx) => (
                <a
                  key={idx}
                  ref={social.ref}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="interactive-hover social-sticker"
                  style={{
                    textDecoration: "none",
                    fontFamily: "var(--font-handwritten)",
                    fontSize: "0.95rem",
                    fontWeight: "bold",
                    color: "white",
                    padding: "8px 16px",
                    backgroundColor: "rgba(17, 24, 39, 0.7)",
                    border: `1px dashed ${social.color}`,
                    borderRadius: "4px",
                    boxShadow: "2px 2px 0px rgba(255,255,255,0.05)",
                    transition: "background-color 0.2s, color 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = social.color;
                    e.target.style.color = "#000";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = "rgba(17, 24, 39, 0.7)";
                    e.target.style.color = "white";
                  }}
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Animated Contact Form */}
        <div
          style={{
            flex: 0.9,
            backgroundColor: "#111827",
            padding: "45px 35px",
            borderRadius: "16px",
            border: "1px dashed rgba(255,255,255,0.1)",
            boxShadow: "6px 6px 0px rgba(34, 211, 238, 0.15)",
            position: "relative",
          }}
        >
          {submitted ? (
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                backgroundColor: "#111827",
                borderRadius: "16px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                padding: "20px",
                zIndex: 5,
              }}
            >
              <div style={{ fontSize: "4rem", marginBottom: "15px" }}>📝</div>
              <h3 style={{ fontFamily: "var(--font-handwritten)", fontSize: "2rem", color: "var(--color-accent)" }}>
                Message Sent!
              </h3>
              <p style={{ color: "var(--color-text-muted)", marginTop: "10px" }}>
                Thanks, Mahabub will get back to you shortly.
              </p>
            </div>
          ) : null}

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "35px" }}>
            
            {/* Name Input */}
            <div style={{ position: "relative" }}>
              <input
                type="text"
                name="name"
                value={form.name}
                onFocus={() => handleFocus("name")}
                onBlur={() => handleBlur("name")}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  backgroundColor: "transparent",
                  border: "none",
                  borderBottom: "2px solid rgba(255, 255, 255, 0.1)",
                  padding: "10px 0",
                  color: "white",
                  fontSize: "1.1rem",
                  fontFamily: "var(--font-sans)",
                  outline: "none",
                  transition: "border-color 0.3s ease",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "var(--color-accent)";
                  handleFocus("name");
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "rgba(255, 255, 255, 0.1)";
                  handleBlur("name");
                }}
              />
              <label
                style={{
                  position: "absolute",
                  left: 0,
                  top: focused.name ? "-18px" : "10px",
                  fontSize: focused.name ? "0.85rem" : "1.1rem",
                  color: focused.name ? "var(--color-accent)" : "var(--color-text-muted)",
                  fontFamily: "var(--font-handwritten)",
                  pointerEvents: "none",
                  transition: "all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)",
                }}
              >
                Your Name
              </label>
            </div>

            {/* Email Input */}
            <div style={{ position: "relative" }}>
              <input
                type="email"
                name="email"
                value={form.email}
                onFocus={() => handleFocus("email")}
                onBlur={() => handleBlur("email")}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  backgroundColor: "transparent",
                  border: "none",
                  borderBottom: "2px solid rgba(255, 255, 255, 0.1)",
                  padding: "10px 0",
                  color: "white",
                  fontSize: "1.1rem",
                  fontFamily: "var(--font-sans)",
                  outline: "none",
                  transition: "border-color 0.3s ease",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "var(--color-accent)";
                  handleFocus("email");
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "rgba(255, 255, 255, 0.1)";
                  handleBlur("email");
                }}
              />
              <label
                style={{
                  position: "absolute",
                  left: 0,
                  top: focused.email ? "-18px" : "10px",
                  fontSize: focused.email ? "0.85rem" : "1.1rem",
                  color: focused.email ? "var(--color-accent)" : "var(--color-text-muted)",
                  fontFamily: "var(--font-handwritten)",
                  pointerEvents: "none",
                  transition: "all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)",
                }}
              >
                Your Email
              </label>
            </div>

            {/* Message Input */}
            <div style={{ position: "relative" }}>
              <textarea
                name="message"
                value={form.message}
                onFocus={() => handleFocus("message")}
                onBlur={() => handleBlur("message")}
                onChange={handleChange}
                required
                rows="4"
                style={{
                  width: "100%",
                  backgroundColor: "transparent",
                  border: "none",
                  borderBottom: "2px solid rgba(255, 255, 255, 0.1)",
                  padding: "10px 0",
                  color: "white",
                  fontSize: "1.1rem",
                  fontFamily: "var(--font-sans)",
                  outline: "none",
                  resize: "none",
                  transition: "border-color 0.3s ease",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "var(--color-accent)";
                  handleFocus("message");
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "rgba(255, 255, 255, 0.1)";
                  handleBlur("message");
                }}
              />
              <label
                style={{
                  position: "absolute",
                  left: 0,
                  top: focused.message ? "-18px" : "10px",
                  fontSize: focused.message ? "0.85rem" : "1.1rem",
                  color: focused.message ? "var(--color-accent)" : "var(--color-text-muted)",
                  fontFamily: "var(--font-handwritten)",
                  pointerEvents: "none",
                  transition: "all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)",
                }}
              >
                Message Details
              </label>
            </div>

            {/* Submit Button */}
            <button
              ref={submitRef}
              type="submit"
              className="interactive-hover"
              style={{
                alignSelf: "flex-start",
                padding: "14px 30px",
                backgroundColor: "var(--color-secondary)",
                color: "var(--color-bg)",
                border: "none",
                borderRadius: "8px",
                fontFamily: "var(--font-handwritten)",
                fontWeight: "bold",
                fontSize: "1.2rem",
                boxShadow: "0 0 15px rgba(34, 211, 238, 0.25)",
                display: "inline-block",
                willChange: "transform",
              }}
            >
              Submit Note ➔
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
