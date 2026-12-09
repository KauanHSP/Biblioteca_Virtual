/*
  Esse arquivo monta um card de livro que aparece na tela inicial,
  demorou bastante para deixar ele bonito
*/

import { useState } from "react";

function LivroCard({
  livro,
  isLoaned,
  borrowlivro,
  checkAvailability,
}) {
  const [isChecking, setIsChecking] = useState(false);
  const [statusConsulta, setStatusConsulta] = useState("");

  const { titulo, autor, genero, paginas, available } = livro;
  const estaDisponivel = available && !isLoaned;

  async function handleConsultar() {
    setIsChecking(true);
    setStatusConsulta("");

    const disponivel = await checkAvailability(livro);
    setIsChecking(false);
    setStatusConsulta(
      disponivel
        ? "Disponível para empréstimo"
        : "Indisponível no momento"
    );
  }

  return (
    <div className="group h-full flex flex-col overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1 border rounded-lg bg-white dark:bg-slate-800">
      <div className="h-32 bg-linear-to-r from-orange-600 to-orange-700 flex items-center justify-center overflow-hidden px-4 text-center dark:bg-linear-to-r dark:from-purple-600 dark:to-purple-700">
        <span className="text-white font-semibold text-lg sm:text-xl leading-snug wrap-break-word transition-transform duration-300 group-hover:scale-105 font-serif">
          {titulo}
         </span>
      </div>

      <div className="p-5 flex-1 flex flex-col gap-3">
        <h3 className="text-xl font-bold">
          Autor: {autor}
        </h3>

        <p className="text-sm text-gray-600 dark:text-gray-400">
          Gênero: {genero}
        </p>

        <p className="text-sm">
          {paginas} páginas
        </p>

        <p
          className={`font-medium ${estaDisponivel
              ? "text-green-600"
              : "text-red-600"
            }`}
        >
          {estaDisponivel
            ? "Disponível Para o Empréstimo"
            : "Indisponível, Aguarde a Devolução"}
        </p>

        {statusConsulta && (
          <p
            className={`text-sm font-medium ${statusConsulta === "Disponível para empréstimo"
                ? "text-blue-600 dark:text-blue-400"
                : "text-amber-600 dark:text-amber-400"
              }`}
          >
            {statusConsulta}
          </p>
        )}

        <div className="mt-auto flex flex-col gap-2">
          <button
            onClick={() => borrowlivro(livro)}
            disabled={!estaDisponivel}
            className="bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-orange-400 transition disabled:bg-gray-400 disabled:cursor-not-allowed
            dark:bg-purple-600 dark:hover:bg-purple-700 dark:focus:ring-purple-400"
          >
            {isLoaned ? "Emprestado" : "Emprestar"}
          </button>

          <button
            onClick={handleConsultar}
            disabled={isChecking}
            className="border px-4 py-2 rounded hover:bg-gray-100 dark:hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-400 transition disabled:opacity-60 dark:focus:ring-purple-400"
          >
            {isChecking ? "Consultando..." : "Consultar disponibilidade"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default LivroCard;