/*
  Aqui se você emprestar livros ele vai aparecer aqui para você devolver
*/
function LoanPanel({ loans, returnlivro }) {
  return (
    <section className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-4">
        Empréstimos Ativos
      </h2>

      {loans.length === 0 ? (
        <p className="text-gray-500">
          Nenhum livro emprestado.
        </p>
      ) : (
        <div className="space-y-4">
          {loans.map((livro) => (
            <div
              key={livro.id}
              className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 border p-4 rounded-lg"
            >
              <div>
                <h3 className="font-semibold">
                  {livro.titulo}
                </h3>

                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {livro.autor}
                </p>
              </div>

              <button
                onClick={() => returnlivro(livro.id)}
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
              >
                Devolver
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default LoanPanel;