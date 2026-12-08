/*
  Aqui é o painelm de atividades, que mostra as últimas ações do usuário, como empréstimos, devoluções e filtros aplicados
*/
import { useEffect, useState } from "react";
import { eventBus } from "../lib/eventBus";

function ActivityPanel() {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    const unsubscribe = eventBus.subscribe((activity) => {
      setActivities((prevActivities) =>
        //aqui limita a quantidade de atividades mostradas para 5, como você pediu nas orientações professor
        [activity, ...prevActivities].slice(0, 5)
      );
    });

    return () => {
      unsubscribe();
    };
  }, []);

  return (
    <section className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-4">
        Atividade Recente
      </h2>

      {activities.length === 0 ? (
        <p className="text-gray-500">
          Nenhuma atividade registrada.
        </p>
      ) : (
        <ul className="space-y-2">
          {activities.map((activity, index) => (
            <li
              key={index}
              className="p-3 border rounded-md bg-gray-50 dark:bg-slate-700"
            >
              {activity}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default ActivityPanel;