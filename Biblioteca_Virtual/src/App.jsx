/*
  Aqui o arquivo principal que monta toda a ordem dos elementos na aplicação
*/

import { useState } from "react";

import Header from "./components/Header";
import FilterBar from "./components/FilterBar";
import LivroGrid from "./components/LivroGrid";
import LoanPanel from "./components/LoanPanel";
import ReservationForm from "./components/ReservationForm";
import ActivityPanel from "./components/ActivityPanel";
import Footer from "./components/Footer";

import { livros, generos } from "./data/Livros.js";
import { eventBus } from "./lib/eventBus.js";

function App() {
  const [selectedGenero, setSelectedGenero] = useState("Todos");
  const [loans, setLoans] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  const filteredlivros =
    selectedGenero === "Todos"
      ? livros
      : livros.filter(
          (livro) => livro.genero === selectedGenero
        );

  function borrowlivro(livro) {
    const jaEmprestado = loans.some((item) => item.id === livro.id);
    if (jaEmprestado) return;

    setLoans((prevLoans) => [...prevLoans, livro]);

    eventBus.publish(`Livro emprestado: ${livro.titulo}`);
  }

  function returnlivro(id) {
    const returnedlivro = loans.find(
      (livro) => livro.id === id
    );

    setLoans((prevLoans) =>
      prevLoans.filter(
        (livro) => livro.id !== id
      )
    );

    if (returnedlivro) {
      eventBus.publish(
        `Livro devolvido: ${returnedlivro.titulo}`
      );
    }
  }

  function toggleTheme() {
    document.documentElement.classList.toggle(
      "dark"
    );

    setDarkMode(!darkMode);
  }

  function handleSelectGenero(genero) {
    setSelectedGenero(genero);
    eventBus.publish(`Filtro aplicado: ${genero}`);
  }

  function checkAvailability(livro) {
    eventBus.publish(
      `Consultando disponibilidade de ${livro.titulo}...`
    );

    const estaDisponivel =
      livro.available && !loans.some((item) => item.id === livro.id);

    return new Promise((resolve) => {
      setTimeout(() => {
        if (estaDisponivel) {
          eventBus.publish(
            `${livro.titulo} disponível para empréstimo`
          );
        } else {
          eventBus.publish(
            `${livro.titulo} indisponível no momento`
          );
        }

        resolve(estaDisponivel);
      }, 1500);
    });
  }

  async function handleCheckAvailability(livro) {
    return await checkAvailability(livro);
  }

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-slate-900 dark:text-white flex flex-col">
      <Header
        loans={loans}
        darkMode={darkMode}
        toggleTheme={toggleTheme}
      />

      <main className="max-w-7xl mx-auto w-full px-4 py-6 flex-1">

        <FilterBar
          generos={generos}
          selectedGenero={selectedGenero}
          setSelectedGenero={handleSelectGenero}
        />

        <LivroGrid
          livros={filteredlivros}
          loans={loans}
          borrowlivro={borrowlivro}
          checkAvailability={handleCheckAvailability}
        />

        <div className="grid md:grid-cols-2 gap-6 mt-8">

          <LoanPanel
            loans={loans}
            returnlivro={returnlivro}
          />

          <ReservationForm />

        </div>

        <div className="mt-8">
          <ActivityPanel />
        </div>

      </main>

      <Footer />
    </div>
  );
}

export default App;