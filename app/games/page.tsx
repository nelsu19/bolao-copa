"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function JogosPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(false);

  // 🔄 buscar jogos do usuário
  async function loadGames() {
    const { data: userData } = await supabase.auth.getUser();

    const user = userData?.user;

    if (!user) return;

    const { data, error } = await supabase
      .from("games")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (!error) {
      setGames(data || []);
    }
  }

  useEffect(() => {
    loadGames();
  }, []);

  // ➕ criar jogo
  async function createGame(e) {
    e.preventDefault();
    setLoading(true);

    const { data: userData } = await supabase.auth.getUser();
    const user = userData?.user;

    if (!user) return;

    const { error } = await supabase.from("games").insert({
      user_id: user.id,
      title,
      description,
    });

    if (error) {
      alert(error.message);
    } else {
      setTitle("");
      setDescription("");
      loadGames();
    }

    setLoading(false);
  }

  return (
    <main className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-2xl font-bold mb-6">Meus Jogos</h1>

      {/* FORMULÁRIO */}
      <form
        onSubmit={createGame}
        className="bg-white p-4 rounded shadow mb-6 space-y-3"
      >
        <input
          placeholder="Título do jogo"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border p-2 rounded"
          required
        />

        <textarea
          placeholder="Descrição"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border p-2 rounded"
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          {loading ? "Salvando..." : "Criar jogo"}
        </button>
      </form>

      {/* LISTA */}
      <div className="space-y-3">
        {games.length === 0 && (
          <p className="text-gray-500">Nenhum jogo criado ainda.</p>
        )}

        {games.map((game) => (
          <div key={game.id} className="bg-white p-4 rounded shadow">
            <h2 className="font-bold">{game.title}</h2>
            <p className="text-gray-600">{game.description}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
