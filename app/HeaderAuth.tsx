"use client";

import { authClient } from "../lib/auth-client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function HeaderAuth() {
  const { data: session, isPending } = authClient.useSession();
  const [role, setRole] = useState<string>("user");
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (session?.user) {
      fetch("/api/me")
        .then((res) => res.json())
        .then((data) => setRole(data.role || "user"))
        .catch(() => setRole("user"));
    } else {
      setRole("user");
    }
  }, [session]);

  if (pathname === "/login" || pathname === "/register") {
    return null;
  }

  const handleSignOut = async () => {
    await authClient.signOut();
    setRole("user");
    router.push("/login");
  };

  return (
    <header className="p-4 bg-gradient-to-r from-pink-500 to-rose-400 text-white flex justify-between items-center shadow-md">
      <Link href="/" className="font-bold text-xl tracking-wide">
        🍬 Мармеладный мир
      </Link>

      <div className="flex items-center gap-4">
        {isPending ? (
          <span className="text-sm opacity-80">Загрузка...</span>
        ) : session ? (
          <>
            {role === "admin" && (
              <Link
                href="/admin"
                className="bg-black text-emerald-400 font-semibold px-3 py-1 rounded text-sm hover:bg-amber-300"
              >
                Админ-панель
              </Link>
            )}
            <span className="text-sm">
              Привет, <strong>{session.user.name}</strong>!
            </span>
            <button
              onClick={handleSignOut}
              className="bg-white/20 hover:bg-white/30 text-white px-3 py-1 rounded text-sm transition"
            >
              Выйти
            </button>
          </>
        ) : (
          <>
            <Link href="/login" className="hover:underline font-medium">
              Войти
            </Link>
            <Link
              href="/register"
              className="bg-white text-pink-600 px-3 py-1 rounded font-medium hover:bg-pink-50"
            >
              Регистрация
            </Link>
          </>
        )}
      </div>
    </header>
  );
}
