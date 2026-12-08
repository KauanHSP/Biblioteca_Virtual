/*
  Aqui é um formulário de reserva
*/

import { useState } from "react";
import { eventBus } from "../lib/eventBus";

function ReservationForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleChange(event) {
    setEmail(event.target.value);

    if (error) {
      setError("");
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSuccess("");

    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setError("Digite seu e-mail para continuar.");
      eventBus.publish("Tentativa de reserva com campo vazio.");
      return;
    }
    //Regex para validar o formato do e-mail, olha o conhecimento das nossas aulas
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(trimmedEmail)) {
      setError("E-mail inválido. Digite um endereço válido (ex: nome@email.com).");
      eventBus.publish("Tentativa de reserva com e-mail inválido.");
      return;
    }

    setError("");
    setSuccess(`Reserva realizada com sucesso para ${trimmedEmail}.`);
    eventBus.publish(`Reserva realizada por ${trimmedEmail}`);
    setEmail("");
  }

  return (
    <section className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-4">
        Reserva de Livros
      </h2>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex flex-col gap-4"
      >
        <input
          type="email"
          placeholder="Digite seu e-mail"
          value={email}
          onChange={handleChange}
          className="
            border
            rounded-lg
            p-3
            bg-white
            dark:bg-slate-800
            dark:border-slate-600
            focus:outline-none
            focus:ring-2
            focus:ring-orange-500
            dark:focus:ring-purple-500
          "
        />

        <button
          type="submit"
          className="
            bg-orange-600
            text-white
            py-3
            rounded-lg
            hover:bg-orange-700
            focus:outline-none
            focus:ring-2
            focus:ring-orange-400
            transition
            dark:bg-purple-600
            dark:hover:bg-purple-700
            dark:focus:ring-purple-400
          "
        >
          Reservar
        </button>
      </form>

      {error && (
        <p className="mt-4 font-medium text-red-600 dark:text-red-400">
          {error}
        </p>
      )}

      {success && (
        <p className="mt-4 font-medium text-green-600 dark:text-green-400">
          {success}
        </p>
      )}
    </section>
  );
}

export default ReservationForm;