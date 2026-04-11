import { useEffect, useState } from "react";

function ContactForm() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 5000); 

    return () => clearTimeout(timer);
  }, []);

  const closeModal = () => {
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <h3>Зворотній зв'язок</h3>

        <form action="https://formspree.io/f/mdapzjya" method="POST">
          <input type="text" name="name" placeholder="Ім’я" required />
          <input type="email" name="email" placeholder="Email" required />
          <input type="tel" name="phone" placeholder="Телефон" />
          <textarea name="message" placeholder="Ваше повідомлення" />

          <button type="submit" style={submitBtn}>
            Відправити
          </button>
        </form>

        <button onClick={closeModal} style={closeBtn}>
          Закрити
        </button>
      </div>
    </div>
  );
}

// стилі
const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.7)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const modalStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "10px",
  width: "300px",
  textAlign: "center",
};

const submitBtn = {
  width: "100%",
  marginTop: "10px",
  padding: "10px",
  background: "green",
  color: "white",
  border: "none",
};

const closeBtn = {
  marginTop: "10px",
  padding: "8px",
  background: "red",
  color: "white",
  border: "none",
};

export default ContactForm;