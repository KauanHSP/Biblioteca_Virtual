/*
  E esse arquivo pega o LivroCard e monta uma grade de livros
*/

import LivroCard from "./LivroCard";

function LivroGrid({
  livros,
  loans,
  borrowlivro,
  checkAvailability,
}) {
  return (
    <section className="py-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {livros.map((livro) => {
          const isLoaned = loans.some((item) => item.id === livro.id);

          return (
            <LivroCard
              key={livro.id}
              livro={livro}
              isLoaned={isLoaned}
              borrowlivro={borrowlivro}
              checkAvailability={checkAvailability}
            />
          );
        })}
      </div>
    </section>
  );
}

export default LivroGrid;