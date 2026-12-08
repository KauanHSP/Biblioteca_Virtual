/*
    Aqui mostra a barra de filtros
*/
function FilterBar({
  generos,
  selectedGenero,
  setSelectedGenero,
}) {
  return (
    <section className="mb-8">
      <h2 className="text-2xl font-bold mb-4">
        Filtrar por Gênero
      </h2>

      <div className="flex flex-wrap gap-3">
        <button
          onClick={() =>
            setSelectedGenero("Todos")
          }
          aria-pressed={selectedGenero === "Todos"}
          className={`px-4 py-2 rounded-lg border transition focus:outline-none focus:ring-2 focus:ring-orange-400 dark:focus:ring-purple-400 ${
            selectedGenero === "Todos"
              ? "bg-orange-600 hover:bg-orange-700 text-white dark:bg-purple-600 dark:hover:bg-purple-700"
              : "bg-white text-black dark:bg-slate-700 dark:text-white"
          }`}
        >
          Todos
        </button>

        {/*
            Eu criei aqui de um modo que é possivel adicionar mais generos no arquivo Livros.js
            e eles vão aparecer aqui automaticamente, sem precisar mexer nesse arquivo.
        */}

        {generos.map((Genero) => (
          <button
            key={Genero}
            onClick={() =>
              setSelectedGenero(Genero)
            }
            aria-pressed={selectedGenero === Genero}
            className={`px-4 py-2 rounded-lg border transition focus:outline-none focus:ring-2 focus:ring-orange-400 dark:focus:ring-purple-400 ${
              selectedGenero === Genero
                ? "bg-orange-600 hover:bg-orange-700 text-white dark:bg-purple-600 dark:hover:bg-purple-700"
                : "bg-white text-black dark:bg-slate-700 dark:text-white"
            }`}
          >
            {Genero}
          </button>
        ))}
      </div>
    </section>
  );
}

export default FilterBar;