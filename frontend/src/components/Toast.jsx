import React, { useEffect, useState } from "react";

const Toast = ({ type, message, onClose }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // bật animation vào
    setVisible(true);

    // tự động tắt sau 3 giây
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onClose, 300); // delay đúng thời gian animation
    }, 3000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      style={{
        position: "fixed",
        top: visible ? "20px" : "-60px", // trượt xuống
        right: "20px",
        padding: "12px 20px",
        borderRadius: "8px",
        color: "white",
        fontSize: "14px",
        fontWeight: "500",
        zIndex: 9999,
        backgroundColor: type === "success" ? "#28a745" : "#dc3545",
        boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
        opacity: visible ? 1 : 0, // mờ dần
        transition: "all 0.3s ease-in-out", // animation mượt
      }}
    >
      {message}
    </div>
  );
};

export default Toast;
