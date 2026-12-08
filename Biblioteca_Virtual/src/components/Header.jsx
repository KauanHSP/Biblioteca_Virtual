/*
    Aqui tem o titulo, o contador de emprestimos e o botão para mudar o tema.
  Eu usei laranja e roxo porque eu gosto dessas cores :)
*/
function Header({ loans, darkMode, toggleTheme }) {
  return (
    <header className="bg-white dark:bg-slate-800 border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-orange-600 dark:text-purple-600">
            Biblioteca Papiros
          </h1>

          <p className="hidden sm:inline text-sm text-gray-500 dark:text-gray-400">
            Sistema de gerenciamento de empréstimos
          </p>
        </div>

        <div className="flex items-center gap-4">
          <span className="font-medium">
            {`Empréstimos (${loans.length})`}
          </span>

          <button
            onClick={toggleTheme}
            className="border px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-400 dark:focus:ring-purple-400"
          >
            {darkMode ? "Tema Claro" : "Tema Escuro"}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;