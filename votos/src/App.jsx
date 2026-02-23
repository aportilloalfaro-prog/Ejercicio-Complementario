import VoteList from "./components/VoteList";
import "./App.css";

export default function App() {
  return (
    <main className="app">
      <header className="header">
        <h1>Contador de Votos</h1>
        <p className="subtitle">Vota y mira el porcentaje en tiempo real</p>
      </header>

      <VoteList />
    </main>
  );
}