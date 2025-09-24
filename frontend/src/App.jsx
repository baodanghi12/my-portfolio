import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Admin from "./pages/Admin";
import LoginPopup from "./components/LoginPopup";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  return (
    <BrowserRouter>
      <Navbar
        loggedIn={loggedIn}
        onLoginClick={() => setShowLogin(true)}
      />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={loggedIn ? <Admin /> : <Home />} />
      </Routes>

      {/* Popup login */}
      <LoginPopup
  isOpen={showLogin}
  onClose={() => setShowLogin(false)}
  onLoginSuccess={() => {
    setLoggedIn(true);
    setShowLogin(false);
  }}
/>
    </BrowserRouter>
  );
}

export default App;
