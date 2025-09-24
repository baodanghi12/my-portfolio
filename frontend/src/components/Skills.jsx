// src/components/Skills.jsx
import React,{forwardRef} from "react";
import "../Skills.css";
const skillSections = [
  {
    title: "USING NOW:",
    items: [
      { icon: "/icons/html5.png", label: "HTML5" },
      { icon: "/icons/css3.png", label: "CSS3" },
      { icon: "/icons/react.png", label: "React" },
      { icon: "/icons/git.png", label: "Git" },
      { icon: "/icons/bootstrap.png", label: "Bootstrap" },
      { icon: "/icons/figma.png", label: "Figma" },
      { icon: "/icons/nodejs.png", label: "NodeJS" },
      { icon: "/icons/mongodb.png", label: "MongoDB" },
      { icon: "/icons/javascript.png", label: "JavaScript" },
    ],
  },
  {
    title: "LEARNING:",
    items: [
      { icon: "/icons/uk.png", label: "English B1/B2" },
      { icon: "/icons/mysql.png", label: "MySQL" },
      { icon: "/icons/typescript.png", label: "TypeScript" },
    ],
  },
  {
    title: "OTHER SKILLS:",
    items: [
      { icon: "/icons/java.png", label: "Java" },
      { icon: "/icons/kotlin.png", label: "Kotlin" },
      { icon: "/icons/sql.png", label: "SQL Server" },
      { icon: "/icons/test.png", label: "Manual Testing" },
    ],
  },
];

export default function Skills() {
  return (
    <div
      id="skills"
      style={{
        width: "100%",
        padding: "10px 0",
        backgroundColor: "black",
        color: "white",
      }}
    >
      <div className="max-w-5xl mx-auto px-4">
        {/* Title */}
        <h2 style={{ textAlign: "center", marginBottom: "24px" }}>
          <span
            style={{
              border: "2px solid white",
              borderRadius: "12px",
              padding: "15px 40px",
              backgroundColor: "black",
              color: "white",
              display: "inline-block",
            }}
          >
            MY SKILLS
          </span>
        </h2>

        {skillSections.map((section, idx) => (
          <div key={idx} className="mb-12">
            <h3 className="text-2xl font-semibold mb-6 max-w-[640px] mx-auto">
              {section.title}
            </h3>

            {/* Grid skills */}
            <div
              className="grid gap-y-8 gap-x-8 justify-center"
              style={{
                gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
                maxWidth: "700px",
                margin: "0 auto",
              }}
            >
              {section.items.map((item, i) => (
                <div
                  key={i}
                  className="flex flex-col items-center hover:scale-105 transition-transform"
                >
                  <img src={item.icon} alt={item.label} className="w-16 h-16" />
                  <p className="mt-2 text-sm font-medium">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
