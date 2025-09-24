// src/components/Projects.jsx
import React, { useState, useEffect, useRef, forwardRef } from "react";

import project1 from "../assets/project1.png";
import project2 from "../assets/project2.png";
import project3 from "../assets/project3.png";
import "../Projects.css";
import {
  SiReact,
  SiTailwindcss,
  SiJavascript,
  SiNodedotjs,
  SiMongodb,
  SiAndroid,
  SiKotlin,
  SiFirebase,
  SiXml,
} from "react-icons/si";

// style chung cho custom icon
const iconStyle = {
  width: "3rem",
  height: "3rem",
  display: "flex",
  alignItems: "center",
  fontSize: "1.5rem",
  justifyContent: "center",
  marginRight: "10px",
};

// tập hợp icon tech
const techIcons = {
  react: <SiReact style={{ fontSize: "3rem", color: "#61DBFB" }} />,
  tailwind: <SiTailwindcss style={{ fontSize: "3rem", color: "#38B2AC" }} />,
  js: <SiJavascript style={{ fontSize: "3rem", color: "#F7DF1E" }} />,
  nodejs: <SiNodedotjs style={{ fontSize: "3rem", color: "#3C873A" }} />,
  mongodb: <SiMongodb style={{ fontSize: "3rem", color: "#4DB33D" }} />,
  android: <SiAndroid style={{ fontSize: "3rem", color: "#3DDC84" }} />,
  kotlin: <SiKotlin style={{ fontSize: "3rem", color: "#A97BFF" }} />,
  firebase: <SiFirebase style={{ fontSize: "3rem", color: "#FFCA28" }} />,
  xml: <SiXml style={{ fontSize: "3rem", color: "#FF6600" }} />,
  java: (
    <div
      style={{
        ...iconStyle,
        fontWeight: "bold",
        fontSize: "1.5rem",
        color: "#5382A1",
      }}
    >
      Java
    </div>
  ),
  mvvm: (
    <div
      style={{
        ...iconStyle,
        fontWeight: "bold",
        fontSize: "1.5rem",
        color: "#6B7280",
      }}
    >
      MVVM
    </div>
  ),
  exoplayer: (
    <div style={{ ...iconStyle, color: "#FF5722" }}>ExoPlayer</div>
  ),
  retrofit: (
    <div style={{ ...iconStyle, color: "#00BFFF" }}>Retrofit</div>
  ),
  livedata: (
    <div style={{ ...iconStyle, color: "#FF69B4" }}>LiveData</div>
  ),
  viewmodel: (
    <div style={{ ...iconStyle, color: "#9ACD32" }}>ViewModel</div>
  ),
};

// danh sách project
const projects = [
  {
    img: project1,
    desc: "Iron Pulse - E-commerce clothing store",
    details: [
      "Roles: Frontend Developer (2 Frontend, 1 backend)",
      "Descriptions: \nA specific ecommerce website selling clothes including user interface and admin interface managing customer support chatbot application from available model",
      "Responsibilities: \n• Design UI/UX and implement functional requirements (front-end and backend) for admin users based on software requirements document. \n• Meet and implement test cases (manual testing) to deliver on time ahead of schedule (2 weeks).",
      { type: "tech", stack: ["react", "tailwind", "js", "nodejs", "mongodb"] },
    ],
  },
  {
    img: project2,
    desc: "Ordering Fastfood Application",
    details: [
      "Roles:  Full Stack Developer",
      "Descriptions:\nA mobile food ordering application that allows users to browse menu items, place orders, and make payments with real-time data updates.",
      "Responsibilities:  \n• Design UI/UX and implement functional requirements (front-end and backend) for admin users based on software requirements document. \n• Built core features such as product detail display, add-to-cart functionality, and order tracking. \n• Applied MVVM architecture for better code organization and maintainability.",
      { type: "tech", stack: ["android", "kotlin", "java", "firebase", "xml", "mvvm"] },
    ],
  },
  {
    img: project3,
    desc: "Music Streaming Application",
    details: [
      "Roles:  Frontend Developer (3 frontend, 2 backend)",
      "Descriptions:  \nA mobile music streaming application using Java for Android.",
      "Responsibilities:  \n• Designed the UI/UX for the music playback interface. \n• Implemented next and previous track functionality using ExoPlayer. \n• Participated in final product testing before presentation.",
      { type: "tech", stack: ["android", "kotlin", "java", "firebase", "xml", "mvvm", "exoplayer"] },
    ],
  },
];
export default function Projects() {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const touchStartRef = useRef(0);
  const touchEndRef = useRef(0);
  const handleTouchStart = (e) => {
  touchStartRef.current = e.touches[0].clientX;
};

const handleTouchMove = (e) => {
  touchEndRef.current = e.touches[0].clientX;
};

const handleTouchEnd = () => {
  const delta = touchEndRef.current - touchStartRef.current;
  if (delta > 50) {
    // swipe right
    setActiveProjectIndex((prev) => (prev - 1 + projects.length) % projects.length);
  } else if (delta < -50) {
    // swipe left
    setActiveProjectIndex((prev) => (prev + 1) % projects.length);
  }
};
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const distance = isMobile ? 180 : 250; // khoảng cách translate cho mobile nhỏ hơn

  return (
  <div id="project" className="projects-container">
    <div className="max-w-5xl mx-auto px-4">
      <h2 style={{ textAlign: "center", marginBottom: "24px" }}>
          <span
            style={{
              border: "2px solid black",
              borderRadius: "12px",
              padding: "15px 40px",
              backgroundColor: "white",
              color: "black",
              display: "inline-block",
              marginTop: "10px",
            }}
          >
            MY PROJECTS
          </span>
        </h2>

      <div
        className="projects-scroll"
        onTouchStart={isMobile ? handleTouchStart : undefined}
        onTouchMove={isMobile ? handleTouchMove : undefined}
        onTouchEnd={isMobile ? handleTouchEnd : undefined}
      >
        {projects.map((project, index) => {
          const total = projects.length;
          const activeIndex = activeProjectIndex ?? 0;

          const leftIndex = (activeIndex - 1 + total) % total;
          const rightIndex = (activeIndex + 1) % total;
          const visibleIndexes = [leftIndex, activeIndex, rightIndex];

          if (!visibleIndexes.includes(index)) return null;

          let offset = 0;
          if (index === activeIndex) offset = 0;
          else if (index === leftIndex) offset = -1;
          else offset = 1;

          const isActive = offset === 0;
          const translateX = offset * distance;
          const scale = isMobile ? (isActive ? 1 : 0.7) : (isActive ? 1 : 0.8);
          const opacity = isActive ? 1 : 0.5;
          const zIndex = isActive ? 10 : 5;

          return (
            <div
              key={index}
              onClick={() => setActiveProjectIndex(index)}
              className="project-card"
              style={{
                position: "absolute",
                top: 0,
                transform: `translateX(${translateX}px) scale(${scale})`,
                zIndex,
                opacity,
              }}
            >
              <div className="project-image">
                <img src={project.img} alt={`Project ${index + 1}`} />
              </div>

              <div className="project-details">
                <p>{project.desc}</p>
                {project.details?.map((item, i) =>
                  typeof item === "string" ? (
                    <p key={i} style={{ whiteSpace: "pre-wrap", color: "#374151" }}>{item}</p>
                  ) : item.type === "tech" ? (
                    <div key={i} className="project-tech">
                      {item.stack.map((tech, j) => (
                        <div key={j} className="project-tech-item">{techIcons[tech]}</div>
                      ))}
                    </div>
                  ) : null
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </div>
);

}
