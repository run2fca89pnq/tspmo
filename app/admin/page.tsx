"use client";

import { useEffect, useState } from "react";
import { authClient } from "../../lib/auth-client";
import { useRouter } from "next/navigation";

interface Dessert {
  id: number;
  title: string;
  description: string;
  price: number;
  category_id: number;
}

export default function AdminPage() {
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();

  const [role, setRole] = useState<string | null>(null);
  const [desserts, setDesserts] = useState<Dessert[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (isPending) return;
    if (!session) {
      router.replace("/");
      return;
    }
    fetch("/api/me")
      .then((res) => res.json())
      .then((data) => {
        if (data.role !== "admin") {
          router.replace("/");
        } else {
          setRole("admin");
        }
      })
      .catch(() => router.replace("/"));
  }, [session, isPending, router]);

  const loadDesserts = async () => {
    const res = await fetch("/api/desserts");
    const data = await res.json();
    if (Array.isArray(data)) setDesserts(data);
  };

  useEffect(() => {
    if (role === "admin") loadDesserts();
  }, [role]);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");

    const res = await fetch("/api/desserts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        description,
        price: Number(price),
        category_id: 1,
      }),
    });

    if (res.ok) {
      setTitle("");
      setDescription("");
      setPrice("");
      setMessage("✅ Товар успешно добавлен!");
      loadDesserts();
    } else {
      const err = await res.json();
      setMessage(`❌ Ошибка: ${err.error || "не удалось добавить"}`);
    }
  };

  const handleDelete = async (id: number) => {
    const res = await fetch(`/api/desserts/${id}`, { method: "DELETE" });
    if (res.ok) {
      setDesserts((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const handleEditPrice = async (item: Dessert) => {
    const newPrice = prompt(`Новая цена для "${item.title}":`, String(item.price));
    if (!newPrice || isNaN(Number(newPrice))) return;

    const res = await fetch(`/api/desserts/${item.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: item.title, price: Number(newPrice) }),
    });

    if (res.ok) loadDesserts();
  };

  if (isPending || role !== "admin") {
    return (
      <div className="p-10 text-center text-gray-500">
        Проверка прав доступа...
      </div>
    );
  }

  return (
    <main className="max-w-4xl mx-auto w-full p-6 space-y-8">
      <div className="bg-amber-50 border border-amber-300 p-4 rounded-xl flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            👑 Панель администратора
          </h1>
          <p className="text-sm text-gray-600">
            Вы вошли как <strong>{session?.user?.name}</strong> (Роль: admin)
          </p>
        </div>
        <span className="bg-amber-400 text-black text-xs font-bold px-3 py-1 rounded-full">
          Всего товаров: {desserts.length}
        </span>
      </div>

      {/* Форма добавления товара */}
      <form
        onSubmit={handleAdd}
        className="bg-white border p-6 rounded-xl shadow-sm space-y-4"
      >
        <h2 className="text-lg font-bold">Добавить новый мармелад в каталог</h2>

        {message && <p className="text-sm font-medium">{message}</p>}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Название (например, Кислые червячки)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="border p-2.5 rounded-lg"
          />
          <input
            type="number"
            placeholder="Цена в ₽ (например, 250)"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
            className="border p-2.5 rounded-lg"
          />
        </div>

        <input
          type="text"
          placeholder="Описание вкуса и состава"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border p-2.5 rounded-lg w-full"
        />

        <button
          type="submit"
          className="bg-pink-600 hover:bg-pink-700 text-white font-medium px-5 py-2.5 rounded-lg"
        >
          + Добавить товар
        </button>
      </form>

      <div className="bg-white border p-6 rounded-xl shadow-sm space-y-4">
        <h2 className="text-lg font-bold">Управление каталогом</h2>

        {desserts.length === 0 ? (
          <p className="text-gray-500 text-sm">В базе пока нет товаров.</p>
        ) : (
          <div className="divide-y">
            {desserts.map((item) => (
              <div
                key={item.id}
                className="py-3 flex justify-between items-center gap-4"
              >
                <div>
                  <p className="font-semibold">{item.title}</p>
                  <p className="text-xs text-gray-500">{item.description}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-bold text-pink-600">{item.price} ₽</span>
                  <button
                    onClick={() => handleEditPrice(item)}
                    className="text-xs bg-gray-100 hover:bg-gray-200 px-2.5 py-1 rounded"
                  >
                    Изменить цену
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="text-xs bg-red-100 text-red-600 hover:bg-red-200 px-2.5 py-1 rounded"
                  >
                    Удалить
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
