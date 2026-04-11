import { useEffect, useState } from "react";

function Footer() {
  const [userAgent, setUserAgent] = useState("");
  const [platform, setPlatform] = useState("");

  useEffect(() => {
    // Отримуємо дані
    const ua = navigator.userAgent;
    const pf = navigator.platform;

    // Зберігаємо в localStorage
    localStorage.setItem("userAgent", ua);
    localStorage.setItem("platform", pf);

    // Дістаємо з localStorage
    setUserAgent(localStorage.getItem("userAgent"));
    setPlatform(localStorage.getItem("platform"));
  }, []);

  return (
    <footer style={{ marginTop: "40px", textAlign: "center" }}>
      <p>© 2026 Резюме Лазора Любомира</p>
      <p>
        <strong>Браузер:</strong> {userAgent}
      </p>
      <p>
        <strong>Платформа:</strong> {platform}
      </p>
    </footer>
  );
}

export default Footer;