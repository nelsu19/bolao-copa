"use client";

import { useState } from "react";
import { supabase } from "../../lib/supabase";

export default function CadastroPage() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [carregando, setCarregando] = useState(false);

async function criarConta(e: React.FormEvent) {
  e.preventDefault();
  setCarregando(true);

  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password: senha,
    });

    if (error) {
      alert(error.message);
      return;
    }

    const user = data.user;

    if (user) {
      // salva perfil
      const { error: profileError } = await supabase
        .from("profiles")
        .upsert({
          id: user.id,
          nome,
          email,
        });

      if (profileError) {
        alert("Erro ao salvar perfil: " + profileError.message);
        return;
      }

      // 🔥 tenta pegar sessão (login automático)
      const { data: sessionData } = await supabase.auth.getSession();
      const session = sessionData?.session;

      if (session) {
        // já logado → redireciona
        window.location.href = "/dashboard";
      } else {
        alert("Conta criada! Verifique seu e-mail para confirmar o cadastro.");
      }

      setNome("");
      setEmail("");
      setSenha("");
    }
  } catch (err) {
    alert("Ocorreu um erro ao criar a conta.");
  } finally {
    setCarregando(false);
  }
}

  return (
    <main className="min-h-screen bg-green-900 text-white flex items-center justify-center px-6">
      <div className="bg-white text-black p-8 rounded-xl shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Criar Conta
        </h1>

        <form onSubmit={criarConta} className="space-y-4">
          <input
            type="text"
            placeholder="Nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className="w-full border rounded-lg px-4 py-3"
            required
          />

          <input
            type="email"
            placeholder="E-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded-lg px-4 py-3"
            required
          />

          <input
            type="password"
            placeholder="Senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            className="w-full border rounded-lg px-4 py-3"
            required
            minLength={6}
          />

          <button
            type="submit"
            disabled={carregando}
            className="w-full bg-green-700 text-white py-3 rounded-lg font-semibold"
          >
            {carregando ? "Criando..." : "Criar Conta"}
          </button>
        </form>
      </div>
    </main>
  );
}