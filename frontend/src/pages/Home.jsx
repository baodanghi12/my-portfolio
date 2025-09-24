import React, { useEffect, useRef } from "react";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import ContactForm from "../components/ContactForm";

export default function Home() {
  // Tạo ref cho mỗi section
  const sectionRefs = {
    about: useRef(null),
    skills: useRef(null),
    project: useRef(null),
    contact: useRef(null),
  };

  useEffect(() => {
    // Kiểm tra localStorage xem có section cần scroll không
    const section = localStorage.getItem("scrollToSection");
    if (section && sectionRefs[section]?.current) {
      sectionRefs[section].current.scrollIntoView({ behavior: "smooth", block: "start" });
      localStorage.removeItem("scrollToSection");
    }
  }, []);

  return (
    <div>
      <About ref={sectionRefs.about} />
      <Projects ref={sectionRefs.project} />
      <Skills ref={sectionRefs.skills} />
      <ContactForm ref={sectionRefs.contact} />
    </div>
  );
}
