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
  const [theme, setTheme] = useState("light");

  // 🔥 Автоматична тема по часу
  useEffect(() => {
    const hour = new Date().getHours();

    if (hour >= 7 && hour < 21) {
      setTheme("light");
    } else {
      setTheme("dark");
    }
  }, []);

  // 🔥 Застосування теми
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  // 🔥 Кнопка перемикання
  const toggleTheme = () => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div className="bg-gray-100 dark:bg-gray-900 dark:text-white min-h-screen transition duration-300">
      
      {/* Header */}
      <Header toggleTheme={toggleTheme} />

      {/* About */}
      <section className="bg-white dark:bg-gray-800 m-4 p-6 rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition duration-300">
        <About />
      </section>

      {/* Education */}
      <section className="bg-white dark:bg-gray-800 m-4 p-6 rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition duration-300">
        <Education />
      </section>

      {/* Skills */}
      <section className="bg-white dark:bg-gray-800 m-4 p-6 rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition duration-300">
        <Skills />
      </section>

      {/* Reviews */}
      <Reviews />

      {/* Modal */}
      <ContactForm />

      {/* Contact */}
      <section className="bg-white dark:bg-gray-800 m-4 p-6 rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition duration-300">
        <Contact />
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 dark:bg-black text-white text-center p-4 mt-6">
        <Footer />
      </footer>
    </div>
  );
}

export default App;