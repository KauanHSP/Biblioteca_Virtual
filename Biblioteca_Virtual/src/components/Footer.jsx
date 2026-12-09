/*
  Só o Footer mesmo, não tem nada mais para eu falar ;)
*/

function Footer() {
  return (
    <footer className="bg-white dark:bg-slate-800 border-t mt-10">
      <div className="max-w-7xl mx-auto px-4 py-6">

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">

          <div>
            <h3 className="font-bold text-lg">
              Biblioteca Papiros
            </h3>

            <p className="text-sm text-gray-600 dark:text-gray-400">
              Seu catálogo digital de livros e empréstimos.
            </p>
          </div>

          <div className="text-center">
            <p className="font-medium">
              Horário de Funcionamento
            </p>

            <p className="text-sm text-gray-600 dark:text-gray-400">
              Segunda a Sexta: 08h às 18h
            </p>
          </div>

          <div className="flex gap-4">
            <a
              href="#"
              className="text-orange-600 hover:underline dark:text-purple-500"
            >
              Catálogo
            </a>

            <a
              href="#"
              className="text-orange-600 hover:underline dark:text-purple-500"
            >
              Empréstimos
            </a>

            <a
              href="#"
              className="text-orange-600 hover:underline dark:text-purple-500"
            >
              Contato
            </a>
          </div>

        </div>

        <div className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
          © 2026 Biblioteca Papiros. Todos os direitos reservados.
        </div>

      </div>
    </footer>
  );
}

export default Footer;