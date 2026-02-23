import { useMemo, useState } from "react";
import VoteOption from "./VoteOption";

const initialOptions = [
  { id: "barcelona", name: "Barcelona", votes: 0 },
  { id: "real", name: "Real Madrid", votes: 0 },
  { id: "atletico", name: "Atletico Madrid", votes: 0 },
];

export default function VoteList() {
  const [options, setOptions] = useState(initialOptions);

  // Total de personas que han votado = suma de votos
  const totalVotes = useMemo(() => {
    return options.reduce((acc, opt) => acc + opt.votes, 0);
  }, [options]);

  function voteFor(id) {
    setOptions((prev) =>
      prev.map((opt) =>
        opt.id === id ? { ...opt, votes: opt.votes + 1 } : opt
      )
    );
  }

  function resetVotes() {
    setOptions((prev) => prev.map((opt) => ({ ...opt, votes: 0 })));
  }

  return (
    <section className="panel">
      <div className="panel-head">
        <div>
          <h2 className="panel-title">Opciones</h2>
          <p className="panel-sub">
            Personas que han votado: <strong>{totalVotes}</strong>
          </p>
        </div>

        <button className="btn btn-secondary" onClick={resetVotes}>
          Reiniciar votos
        </button>
      </div>

      <div className="options">
        {options.map((opt) => {
          const percent = totalVotes === 0 ? 0 : (opt.votes / totalVotes) * 100;

          return (
            <VoteOption
              key={opt.id}
              name={opt.name}
              votes={opt.votes}
              percent={percent}
              onVote={() => voteFor(opt.id)}
            />
          );
        })}
      </div>
    </section>
  );
}