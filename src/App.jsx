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
  // 1. Початкова тема: або з пам'яті, або по часу (день/ніч)
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved) return saved;
    const hour = new Date().getHours();
    return (hour >= 7 && hour < 21) ? "light" : "dark";
  });

  // 2. Ефект для зміни теми та збереження в localStorage
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  // 3. Функція для перемикання теми
  const toggleTheme = () => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div className="bg-gray-100 dark:bg-gray-900 dark:text-white min-h-screen transition-colors duration-500">
      
      {/* ПЕРЕДАЄМО функцію в Header */}
      <Header toggleTheme={toggleTheme} />

      <main className="container mx-auto py-8">
        {/* Кожна секція з анімацією при наведенні та підтримкою темної теми */}
        <section className="bg-white dark:bg-gray-800 m-4 p-6 rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
          <About />
        </section>

        <section className="bg-white dark:bg-gray-800 m-4 p-6 rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
          <Education />
        </section>

        <section className="bg-white dark:bg-gray-800 m-4 p-6 rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
          <Skills />
        </section>

        <Reviews />

        <ContactForm />

        <section className="bg-white dark:bg-gray-800 m-4 p-6 rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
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