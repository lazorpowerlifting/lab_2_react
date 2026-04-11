function Header({ toggleTheme }) {
  return (
    <header className="flex flex-col items-center bg-purple-600 dark:bg-purple-800 text-white p-6 shadow-md transition-colors duration-500">
      
      <h1 className="text-4xl font-bold mb-2">Любомир Лазор</h1>
      <p className="text-xl opacity-90">Студент кібербезпеки</p>

      <button
        onClick={toggleTheme}
        className="mt-4 px-6 py-2 bg-white text-purple-700 font-semibold rounded-lg shadow-md hover:bg-gray-100 active:scale-95 transition-all duration-300"
      >
        🌙 / ☀️ Змінити тему
      </button>

    </header>
  );
}

export default Header;