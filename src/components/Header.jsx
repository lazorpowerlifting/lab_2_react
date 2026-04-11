function Header({ toggleTheme }) {
  return (
    <header className="flex flex-col items-center bg-blue-600 dark:bg-blue-800 text-white p-6 shadow-md">
      
      <h1 className="text-4xl font-bold mb-2">Любомир Лазор</h1>
      <p className="text-xl opacity-90">Студент кібербезпеки</p>

      <button
        onClick={toggleTheme}
        className="mt-4 px-4 py-2 bg-white text-black rounded-lg hover:bg-gray-200 transition"
      >
        🌙 / ☀️ Змінити тему
      </button>

    </header>
  );
}

export default Header;