import { jogos } from "../data/jogos";

export default function Home() {
  return (
    <main className="min-h-screen bg-green-900 text-white px-6 py-10">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold text-center mb-2">
          ⚽ Bolão da Copa 2026
        </h1>

        <p className="text-center mb-10">
          Faça seus palpites e acompanhe sua posição no ranking.
        </p>

        <h2 className="text-3xl font-semibold mb-6">
          Jogos do Dia
        </h2>

        <div className="space-y-4">
          {jogos.map((jogo) => (
            <div
              key={jogo.id}
              className="bg-white text-black rounded-xl p-5 shadow"
            >
              <p className="font-semibold mb-4">
                {jogo.data} • {jogo.horario}
              </p>

              <div className="flex items-center justify-between gap-4 flex-wrap">
                <span className="font-bold">
                  {jogo.timeA}
                </span>

                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min="0"
                    className="w-16 border rounded px-2 py-1 text-center"
                  />

                  <span>x</span>

                  <input
                    type="number"
                    min="0"
                    className="w-16 border rounded px-2 py-1 text-center"
                  />
                </div>

                <span className="font-bold">
                  {jogo.timeB}
                </span>

                <button className="bg-green-700 text-white px-4 py-2 rounded-lg">
                  Salvar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}