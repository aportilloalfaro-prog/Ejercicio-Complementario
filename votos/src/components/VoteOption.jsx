export default function VoteOption({ name, votes, percent, onVote }) {
  return (
    <article className="option-card">
      <div className="option-top">
        <div>
          <h3 className="option-name">{name}</h3>
          <p className="option-meta">
            Votos: <strong>{votes}</strong> • Porcentaje: <strong>{percent.toFixed(1)}%</strong>
          </p>
        </div>

        <button className="btn btn-primary" onClick={onVote}>
          Votar
        </button>
      </div>

      <div className="progress">
        <div className="progress-bar" style={{ width: `${percent}%` }} />
      </div>
    </article>
  );
}