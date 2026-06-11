"use client";

import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function DashboardPage() {
    
  const router = useRouter();

  const [user, setUser] = useState<any>(null);
  const [games, setGames] = useState<any[]>([]);

  // 🔒 proteção
  useEffect(() => {
    async function checkUser() {
      const { data } = await supabase.auth.getUser();

      if (!data.user) {
        router.push("/login");
        return;
      }

      setUser(data.user);
    }

    checkUser();
  }, [router]);

  // 📊 carregar jogos
  useEffect(() => {
    async function loadGames() {
      const { data: userData } = await supabase.auth.getUser();
      const user = userData?.user;

      if (!user) return;

      const { data } = await supabase
        .from("games")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      setGames(data || []);
    }

    loadGames();
  }, []);

  const totalGames = games.length;

  const today = new Date().toISOString().split("T")[0];

  const gamesToday = games.filter(
    (g) => g.created_at?.split("T")[0] === today
  ).length;

  const lastGame = games[0];

  async function logout() {
    await supabase.auth.signOut();
    router.push("/login");
  }
const chartData = games.reduce((acc: any[], game) => {
  const date = game.created_at?.split("T")[0];

  const existing = acc.find((item) => item.date === date);

  if (existing) {
    existing.total += 1;
  } else {
    acc.push({ date, total: 1 });
  }

  return acc;
}, []);
  return (
    <main className="min-h-screen bg-gray-50 p-4 sm:p-6">
      <div className="max-w-5xl mx-auto">

        {/* HEADER MOBILE FRIENDLY */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
              Dashboard
            </h1>
            <p className="text-gray-500 text-sm sm:text-base">
              Gerencie seus jogos
            </p>
          </div>

          <button
            onClick={logout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm sm:text-base w-full sm:w-auto"
          >
            Sair
          </button>
        </div>

        {/* USER */}
        {user && (
          <p className="mb-4 text-gray-600 text-sm sm:text-base">
            Olá, {user.email}
          </p>
        )}

        {/* CARDS MOBILE FIRST */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">

          <div className="bg-white p-4 sm:p-5 rounded-xl shadow-sm border">
            <p className="text-gray-500 text-sm">Total de Jogos</p>
            <p className="text-2xl sm:text-3xl font-bold">{totalGames}</p>
          </div>

          <div className="bg-white p-4 sm:p-5 rounded-xl shadow-sm border">
            <p className="text-gray-500 text-sm">Jogos Hoje</p>
            <p className="text-2xl sm:text-3xl font-bold">{gamesToday}</p>
          </div>

          <div className="bg-white p-4 sm:p-5 rounded-xl shadow-sm border">
            <p className="text-gray-500 text-sm">Último Jogo</p>
            <p className="font-semibold text-sm sm:text-base">
              {lastGame?.title || "Nenhum jogo"}
            </p>
          </div>

        </div>
<div className="bg-white p-5 rounded-xl shadow-sm border mb-6">
  <h2 className="font-bold mb-4">Atividade dos Jogos</h2>

  <div className="w-full h-64">
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={chartData}>
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Line
          type="monotone"
          dataKey="total"
          stroke="#16a34a"
          strokeWidth={2}
        />
      </LineChart>
    </ResponsiveContainer>
  </div>
</div>
        {/* LISTA MOBILE FRIENDLY */}
        <div className="bg-white rounded-xl shadow-sm border p-4 sm:p-5">
          <h2 className="font-bold mb-4 text-base sm:text-lg">
            Seus Jogos
          </h2>

          {games.length === 0 && (
            <p className="text-gray-500 text-sm">
              Nenhum jogo criado ainda.
            </p>
          )}

          <div className="space-y-3">
            {games.map((game) => (
              <div
                key={game.id}
                className="p-3 sm:p-4 border rounded-lg hover:bg-gray-50 transition"
              >
                <p className="font-semibold text-sm sm:text-base">
                  {game.title}
                </p>
                <p className="text-xs sm:text-sm text-gray-500">
                  {game.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}