"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function PerfilPage() {
  const router = useRouter();

  const [user, setUser] = useState<any>(null);
  const [nome, setNome] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔒 proteção
  useEffect(() => {
    async function loadUser() {
      const { data } = await supabase.auth.getUser();

      if (!data.user) {
        router.push("/login");
        return;
      }

      setUser(data.user);

      // buscar perfil
      const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", data.user.id)
        .single();

      if (profile) {
        setNome(profile.nome || "");
      }
    }

    loadUser();
  }, [router]);

  // 💾 salvar perfil
  async function saveProfile(e: any) {
    e.preventDefault();
    setLoading(true);

    if (!user) return;

    const { error } = await supabase
      .from("profiles")
      .upsert({
        id: user.id,
        nome,
        email: user.email,
      });

    if (error) {
      alert(error.message);
    } else {
      alert("Perfil atualizado com sucesso!");
    }

    setLoading(false);
  }

  // 🚪 logout
  async function logout() {
    await supabase.auth.signOut();
    router.push("/login");
  }

  return (
    <main className="min-h-screen bg-gray-50 p-4 sm:p-6">
      <div className="max-w-xl mx-auto">

        {/* HEADER */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Meu Perfil</h1>

          <button
            onClick={logout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg"
          >
            Sair
          </button>
        </div>

        {/* CARD */}
        <div className="bg-white p-5 rounded-xl shadow-sm border">

          <p className="text-gray-500 text-sm mb-2">
            Email
          </p>
          <p className="mb-4 font-semibold">
            {user?.email}
          </p>

          <form onSubmit={saveProfile} className="space-y-4">

            <div>
              <label className="text-sm text-gray-600">
                Nome
              </label>

              <input
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                className="w-full border p-2 rounded-lg mt-1"
                placeholder="Seu nome"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 text-white py-2 rounded-lg"
            >
              {loading ? "Salvando..." : "Salvar perfil"}
            </button>

          </form>

        </div>

      </div>
    </main>
  );
}