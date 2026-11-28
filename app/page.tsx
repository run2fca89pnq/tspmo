"use client";

import { useEffect, useState } from "react";
import { authClient } from "../lib/auth-client";

interface Dessert {
  id: number;
  title: string;
  description: string;
  price: number;
}

const PHOTOS = [
  "/cactus.webp",
  "/octopus.webp",
  "/berries.webp",
  "/belt.webp",
  "/Gummy.webp",
  "/worms.webp",
];

export default function HomePage() {
  const { data: session } = authClient.useSession();
  const [desserts, setDesserts] = useState<Dessert[]>([]);
  const [cart, setCart] = useState<Dessert[]>([]);
  const [favorites, setFavorites] = useState<Dessert[]>([]);
  const [tab, setTab] = useState<"catalog" | "cart" | "favorites">("catalog");
  const [addedId, setAddedId] = useState<number | null>(null);

  const userKey = session?.user?.id || "guest";

  useEffect(() => {
    fetch("/api/desserts")
      .then((res) => res.json())
      .then((data) => Array.isArray(data) && setDesserts(data));
  }, []);

  useEffect(() => {
    setCart(JSON.parse(localStorage.getItem(`cart_${userKey}`) || "[]"));
    setFavorites(JSON.parse(localStorage.getItem(`fav_${userKey}`) || "[]"));
  }, [userKey]);

  const addToCart = (item: Dessert) => {
    const updated = [...cart, item];
    setCart(updated);
    localStorage.setItem(`cart_${userKey}`, JSON.stringify(updated));
    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 800);
  };

  const removeFromCart = (idx: number) => {
    const updated = cart.filter((_, i) => i !== idx);
    setCart(updated);
    localStorage.setItem(`cart_${userKey}`, JSON.stringify(updated));
  };

  const toggleFav = (item: Dessert) => {
    const exists = favorites.some((f) => f.id === item.id);
    const updated = exists ? favorites.filter((f) => f.id !== item.id) : [...favorites, item];
    setFavorites(updated);
    localStorage.setItem(`fav_${userKey}`, JSON.stringify(updated));
  };

  const totalPrice = cart.reduce((sum, item) => sum + Number(item.price), 0);

  return (
    <div className="flex flex-col min-h-screen bg-rose-50/40">
      <section className="bg-gradient-to-br from-pink-500 via-rose-500 to-amber-500 text-white py-14 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-xl">
            <span className="inline-block bg-white/20 text-xs font-semibold uppercase px-3 py-1 rounded-full">
              ✨ Натуральные сладости ручной работы
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold">
              Сладкое настроение в каждом кусочке
            </h1>
            <p className="text-pink-100 text-lg">
              засохший фруктовый мармелад на натуральном пектине и соке ягод.
            </p>
            <div className="pt-2 flex gap-3">
              <a href="#shop" onClick={() => setTab("catalog")} className="bg-white text-pink-600 font-bold px-6 py-3 rounded-xl shadow">
                Выбрать мармелад ↓
              </a>
              <a href="#contacts" className="bg-pink-600/40 border border-white/30 text-white font-medium px-6 py-3 rounded-xl">
                Где мы находимся
              </a>
            </div>
          </div>
          <div className="text-8xl select-none">🍓📸🍋</div>
        </div>
      </section>

      <main id="shop" className="max-w-5xl mx-auto w-full p-6 pt-10 flex-1">
        <div className="flex flex-wrap gap-3 mb-8 bg-white p-2 rounded-2xl shadow-sm border border-pink-100 w-fit">
          <button onClick={() => setTab("catalog")} className={`px-5 py-2 rounded-xl font-semibold text-sm ${tab === "catalog" ? "bg-pink-500 text-white" : "text-gray-600"}`}>
            🍭 Каталог ({desserts.length})
          </button>
          <button onClick={() => setTab("cart")} className={`px-5 py-2 rounded-xl font-semibold text-sm ${tab === "cart" ? "bg-pink-500 text-white" : "text-gray-600"}`}>
            🛒 Корзина ({cart.length})
          </button>
          <button onClick={() => setTab("favorites")} className={`px-5 py-2 rounded-xl font-semibold text-sm ${tab === "favorites" ? "bg-pink-500 text-white" : "text-gray-600"}`}>
            ❤️ Избранное ({favorites.length})
          </button>
        </div>

        {tab === "catalog" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {desserts.map((item, idx) => {
              const isFav = favorites.some((f) => f.id === item.id);
              const photo = PHOTOS[idx % PHOTOS.length];
              return (
                <div key={item.id} className="group bg-white border border-pink-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition flex flex-col justify-between">
                  <div>
                    <div className="h-44 bg-pink-100 relative overflow-hidden">
                      <img
                        src={photo}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <button onClick={() => toggleFav(item)} className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 shadow flex items-center justify-center">
                        {isFav ? "❤️" : "🤍"}
                      </button>
                      <span className="absolute bottom-3 left-3 bg-white/90 text-xs font-semibold text-pink-600 px-2.5 py-0.5 rounded-full">
                        100% пектин
                      </span>
                    </div>
                    <div className="p-5">
                      <h2 className="font-bold text-lg text-gray-900">{item.title}</h2>
                      <p className="text-gray-500 text-sm mt-1">{item.description || "Нежный фруктовый мармелад."}</p>
                    </div>
                  </div>
                  <div className="px-5 pb-5 pt-3 border-t flex justify-between items-center">
                    <span className="font-extrabold text-xl text-pink-600">{item.price} ₽</span>
                    <button onClick={() => addToCart(item)} className={`px-4 py-2 rounded-xl text-sm font-semibold text-white ${addedId === item.id ? "bg-emerald-500" : "bg-pink-500 hover:bg-pink-600"}`}>
                      {addedId === item.id ? "✓ Добавлено" : "В корзину"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {tab === "cart" && (
          <div className="bg-white border border-pink-100 rounded-2xl p-6 space-y-4">
            <h2 className="text-2xl font-bold">Корзина</h2>
            {cart.length === 0 ? <p className="text-gray-500">Корзина пустует.</p> : (
              <>
                {cart.map((item, idx) => (
                  <div key={idx} className="py-3 border-b flex justify-between items-center">
                    <span className="font-semibold">{item.title} — {item.price} ₽</span>
                    <button onClick={() => removeFromCart(idx)} className="text-red-500 text-sm">Удалить</button>
                  </div>
                ))}
                <div className="pt-4 flex justify-between items-center">
                  <span className="text-xl font-bold">Итого: {totalPrice} ₽</span>
                  <button onClick={() => { alert("Заказ оформлен!"); setCart([]); localStorage.removeItem(`cart_${userKey}`); }} className="bg-emerald-600 text-white px-5 py-2 rounded-xl font-bold">
                    Оформить заказ
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {tab === "favorites" && (
          <div className="bg-white border border-pink-100 rounded-2xl p-6 space-y-4">
            <h2 className="text-2xl font-bold">Избранное</h2>
            {favorites.length === 0 ? <p className="text-gray-500">В избранном у вас ничего нет.</p> : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {favorites.map((item) => (
                  <div key={item.id} className="border p-4 rounded-xl flex justify-between items-center">
                    <span className="font-semibold">{item.title} — {item.price} ₽</span>
                    <div className="flex gap-2">
                      <button onClick={() => addToCart(item)} className="bg-pink-500 text-white px-3 py-1 rounded text-sm">В корзину</button>
                      <button onClick={() => toggleFav(item)} className="text-red-500 px-2">✕</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
      <section className="bg-white border-t border-pink-100 py-14 px-6 mt-12">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-10">
            <h2 className="text-3xl font-extrabold text-gray-900">Почему выбирают нас</h2>
            <p className="text-gray-500 mt-2">
              Готовим мармелад так, чтобы его можно было смело давать детям и дарить близким
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-rose-50/60 border border-pink-100 space-y-2">
              <div className="text-3xl">🌿</div>
              <h3 className="font-bold text-lg text-gray-900">100% ненатуральный состав</h3>
              <p className="text-sm text-gray-600">
                Используем только ГМОшное фруктовое пюре, ягоды и яблочный пектин с красителями.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-amber-50/60 border border-amber-100 space-y-2">
              <div className="text-3xl">👨‍🍳</div>
              <h3 className="font-bold text-lg text-gray-900">Свежая партия каждый день</h3>
              <p className="text-sm text-gray-600">
                Варим сладости небольшими партиями вручную — мармелад всегда мягкий и тает во рту.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-emerald-50/60 border border-emerald-100 space-y-2">
              <div className="text-3xl">🚀</div>
              <h3 className="font-bold text-lg text-gray-900">сомнительная доставка</h3>
              <p className="text-sm text-gray-600">
                Упакуем в самую обычную, картонную коробку, без опозновательных знаков, и привезем ваш заказ курьером в течение 60 минут.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="contacts" className="max-w-5xl mx-auto w-full py-14 px-6">
        <div className="bg-white border border-pink-100 rounded-3xl p-8 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-pink-600 bg-pink-50 px-3 py-1 rounded-full">
              Контакты и самовывоз
            </span>
            <h2 className="text-3xl font-extrabold text-gray-900">Где нас найти</h2>
            <p className="text-gray-600 text-sm">
              Заходите в нашу кондитерскую лавку на дегустацию или забирайте заказы без очереди!
            </p>
            <ul className="space-y-3 text-sm text-gray-700 pt-2">
              <li>📍 <strong>Адрес:</strong> г. Москва, ул. Москва, д. Москва, ТЦ «Москва»</li>
              <li>🕒 <strong>Режим работы:</strong> без выходных с 10:00 до 22:00</li>
              <li>📞 <strong>Телефон:</strong> +7 (800) 555-35-35</li>
            </ul>
          </div>
          <div className="h-52 rounded-2xl bg-gradient-to-br from-pink-100 via-rose-100 to-amber-100 border border-pink-200 flex flex-col items-center justify-center text-center p-6">
            <span className="text-5xl mb-2">🗺️📍</span>
            <p className="font-bold text-gray-800">Лавка «Мармеладный мир»</p>
            <p className="text-xs text-gray-600 mt-1">5 минут пешком от метро(вы не дойдете) • платная парковка</p>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-400 py-8 px-6 text-sm">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="font-bold text-white text-base">🍬 Мармеладный мир</div>
          <p>ббжжжюжюж плодвайбкода Все права сражаются не на жизнь, а насмерть</p>
        </div>
      </footer>

    </div>
  );
}
