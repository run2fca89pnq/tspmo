"use client";

import { useState } from "react";
import { authClient } from "../../lib/auth-client";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { error: authError } = await authClient.signUp.email({
      email,
      password,
      name,
    });

    setLoading(false);

    if (authError) {
      setError(authError.message || "Ошибка регистрации");
    } else {
      router.push("/");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-rose-50 to-amber-100 p-6">
      <main className="w-full max-w-md bg-white/95 backdrop-blur-sm border border-pink-100 rounded-3xl p-8 shadow-xl space-y-6">
        <div className="text-center space-y-2">
          <Link href="/" className="inline-block text-4xl hover:scale-110 transition-transform">
            👀привет
          </Link>
          <h1 className="text-2xl font-extrabold text-gray-900">
            Создать аккаунт
          </h1>
          <p className="text-sm text-gray-500">
            Присоединяйтесь к «Мармеладному миру»
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-sm p-3.5 rounded-xl flex items-center gap-2">
            <span>⚠️</span>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-gray-700">
              Имя
            </label>
            <input
              type="text"
              placeholder="Как вас зовут?"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-gray-200 bg-gray-50/50 focus:bg-white focus:border-pink-400 focus:ring-2 focus:ring-pink-200 outline-none p-3 rounded-xl text-sm transition"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-gray-700">
              Email
            </label>
            <input
              type="email"
              placeholder="name@example.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-200 bg-gray-50/50 focus:bg-white focus:border-pink-400 focus:ring-2 focus:ring-pink-200 outline-none p-3 rounded-xl text-sm transition"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-gray-700">
              Пароль (от 8 символов)
            </label>
            <input
              type="password"
              placeholder="••••••••"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-200 bg-gray-50/50 focus:bg-white focus:border-pink-400 focus:ring-2 focus:ring-pink-200 outline-none p-3 rounded-xl text-sm transition"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-bold p-3 rounded-xl shadow-md hover:shadow-lg transition disabled:opacity-50 mt-2"
          >
            {loading ? "Отправка..." : "Зарегистрироваться"}
          </button>
        </form>

        <div className="pt-2 border-t border-gray-100 text-center space-y-2 text-sm">
          <p className="text-gray-600">
            Уже есть аккаунт?{" "}
            <Link
              href="/login"
              className="text-pink-600 font-semibold hover:underline"
            >
              Войти
            </Link>
          </p>
          <p>
            <Link href="/" className="text-xs text-gray-400 hover:text-gray-600">
              ← Вернуться на витрину
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
