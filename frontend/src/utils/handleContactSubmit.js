import emailjs from "emailjs-com";

export const handleContactSubmit = async (event, formData, setStatus) => {
  event.preventDefault();

  if (!formData.name || !formData.email || !formData.message) {
    setStatus({ type: "error", message: "⚠ Please fill in all required fields." });
    return;
  }

  try {
    // 🔍 Debug xem env có nhận không
    console.log("Service:", import.meta.env.VITE_EMAILJS_SERVICE_ID);
    console.log("Template:", import.meta.env.VITE_EMAILJS_TEMPLATE_ID);
    console.log("PublicKey:", import.meta.env.VITE_EMAILJS_PUBLIC_KEY);

    const result = await emailjs.send(
  import.meta.env.VITE_EMAILJS_SERVICE_ID, // SERVICE_ID
  import.meta.env.VITE_EMAILJS_TEMPLATE_ID, // TEMPLATE_ID
  {
    from_name: formData.name,
    from_email: formData.email,
    phone: formData.phone,
    message: formData.message,
    time: new Date().toLocaleString(),
  },
  import.meta.env.VITE_EMAILJS_PUBLIC_KEY // PUBLIC_KEY
);

    console.log("EmailJS Result:", result.text);
    setStatus({ type: "success", message: "✅ Message sent successfully!" });
    return true;
  } catch (error) {
    console.error("EmailJS Error:", error);
    setStatus({ type: "error", message: "❌ Failed to send message. Please try again." });
    return false;
  }
};
