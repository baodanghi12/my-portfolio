// src/components/About.jsx
import React, { useState, useRef, useEffect, forwardRef } from "react";
import profileImage from "../assets/dev.png";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";
import "../About.css";


export default function About() {
  const [showAll, setShowAll] = useState(false);
  const contentRef = useRef(null);
  const [contentHeight, setContentHeight] = useState(0);

  const [isDragging, setIsDragging] = useState(false);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [isLocked, setIsLocked] = useState(false); // trạng thái lock/unlock ảnh
  const startPos = useRef({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const bounds = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - bounds.left; // tọa độ chuột trong div
    const y = e.clientY - bounds.top;
    const centerX = bounds.width / 2;
    const centerY = bounds.height / 2;

    const rotateX = ((y - centerY) / centerY) * 10; // góc nghiêng tối đa 10 độ
    const rotateY = ((x - centerX) / centerX) * 10;

    setRotation({ x: -rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 }); // reset về vị trí ban đầu
  };

  useEffect(() => {
    if (contentRef.current) {
      setContentHeight(contentRef.current.scrollHeight);
    }
  }, []);

  const handleToggle = () => setShowAll((prev) => !prev);

  // Reset rotation khi unlock
  useEffect(() => {
    if (!isLocked) setRotation({ x: 0, y: 0 });
  }, [isLocked]);

  return (
    <section id="about" ref={contentRef} className="about-section">
      <div className="container">
        <motion.div
          className="about-intro"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 1 }}
        >
          {/* Text bên trái */}
          <motion.div
            className="about-text"
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <h2>Hi, I am</h2>
            <h1>Do Nguyen Quoc Bao</h1>
            <p>Front-end Developer / UI Designer</p>

            {/* Social + CV */}
            <div className="social-and-cv">
              <motion.div
                className="social-icons"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.5 }}
              >
                <a
                  href="https://github.com/baodanghi12"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon github"
                >
                  <FaGithub size={50} />
                </a>
                <a
                  href="https://linkedin.com/in/dnqbao291103/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon linkedin"
                >
                  <FaLinkedin size={50} />
                </a>

                <motion.a
                  href="/CV_FresherFrontendDeveloper.pdf"
                  download="CV_FresherFrontendDeveloper.pdf"
                  className="download-btn"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>Download CV</span>
                  <motion.span className="download-border" />
                </motion.a>
              </motion.div>
            </div>
           
          </motion.div>

          {/* Ảnh bên phải với hiệu ứng hover */}
          <motion.div
            className="about-image"
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            <div
              className="image-wrapper"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
                transformStyle: "preserve-3d",
                transition: "transform 0.3s ease",
              }}
            >
              <img src={profileImage} alt="Do Nguyen Quoc Bao" />
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Short Description */}
      <motion.div
        className="about-description"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1, delay: 0.6 }}
      >
        <div className="description-content">
          <div className="line" />
          <h3>IT BERRIES</h3>
          <p>
            A recent Front-end Developer graduate with a strong passion for designing and building modern,
            responsive, and user-friendly web applications. Proficient in ReactJS, HTML, CSS, and JavaScript,
            with hands-on experience developing personal projects such as e-commerce websites, management dashboards,
            and interactive web interfaces. These projects have allowed me to practice component-based architecture,
            state management with Redux, routing with React Router, and creating responsive designs that work seamlessly across different devices.

          </p>
          <div
            ref={contentRef}
            className={`extra-content ${showAll ? "open" : ""}`}
            style={{ maxHeight: showAll ? `${contentHeight}px` : "0px" }}
          >
            <p> Committed to continuous learning, I actively explore the latest web technologies, frameworks,
              and best practices to enhance both the functionality and the user experience of the applications I develop.
              I have a strong attention to detail and focus on writing clean, maintainable, and scalable code, following industry
              standards and optimizing performance wherever possible.
</p>
            <p>Beyond technical skills, I have developed problem-solving abilities and a collaborative mindset through both individual and group projects.
              I value clear communication, teamwork, and adaptability, understanding that building effective software requires cooperation and continuous feedback.</p>
            <p>I am highly motivated to join a professional environment where I can contribute to meaningful projects, take on challenges,
              and grow as a developer. My goal is to deliver high-quality web solutions that not only meet functional requirements but also provide an excellent user experience.</p>
          </div>
          <div className="line" />
          <button onClick={handleToggle} className="toggle-btn">
            | {showAll ? "SHOW LESS" : "READ MORE"} |
          </button>
        </div>
      </motion.div>
    </section>
  );
}
