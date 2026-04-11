import { useState, useEffect } from "react";
import Header from "./components/Header";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Reviews from "./components/Reviews";
import Footer from "./components/Footer";
import ContactForm from "./components/ContactForm";

function App() {
  // 1. Беремо початкову тему або з пам'яті браузера, або по часу
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved) return saved;
    
    const hour = new Date().getHours();
    return (hour >= 7 && hour < 21) ? "light" : "dark";
  });

  // 2. Застосовуємо тему до всього документа і зберігаємо в пам'ять
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  // 3. Функція для кнопки
  const toggleTheme = () => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  };

  return (
    // Додав клас dark:text-white сюди, щоб текст ставав білим всюди
    <div className="bg-gray-100 dark:bg-gray-900 dark:text-white min-h-screen transition duration-300">
      
      {/* ПЕРЕДАЄМО функцію в Header */}
      <Header toggleTheme={toggleTheme} currentTheme={theme} />

      <main className="container mx-auto py-8">
        <section className="bg-white dark:bg-gray-800 m-4 p-6 rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition duration-300">
          <About />
        </section>

        <section className="bg-white dark:bg-gray-800 m-4 p-6 rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition duration-300">
          <Education />
        </section>

        <section className="bg-white dark:bg-gray-800 m-4 p-6 rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition duration-300">
          <Skills />
        </section>

        <Reviews />

        <ContactForm />

        <section className="bg-white dark:bg-gray-800 m-4 p-6 rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition duration-300">
          <Contact />
        </section>
      </main>

      <footer className="bg-gray-800 dark:bg-black text-white text-center p-4 mt-6">
        <Footer />
      </footer>
    </div>
  );
}

export default App;