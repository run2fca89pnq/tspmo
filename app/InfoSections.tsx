export default function InfoSections() {
  return (
    <>
      <section className="bg-white border-t border-pink-100 py-14 px-6 mt-12">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-10">
            <h2 className="text-3xl font-extrabold text-gray-900">
              Почему выбирают нас
            </h2>
            <p className="text-gray-500 mt-2">
              Готовим мармелад так, чтобы его можно было смело давать детям и дарить близким
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-rose-50/60 border border-pink-100 space-y-2">
              <div className="text-3xl">🌿</div>
              <h3 className="font-bold text-lg text-gray-900">100% натуральный состав</h3>
              <p className="text-sm text-gray-600">
                Используем только натуральное фруктовое пюре, ягоды и яблочный пектин без красителей.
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
              <h3 className="font-bold text-lg text-gray-900">Быстрая доставка</h3>
              <p className="text-sm text-gray-600">
                Упакуем в подарочную коробку и привезем ваш заказ курьером в течение 60 минут.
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
              <li>📍 <strong>Адрес:</strong> г. Москва, ул. Сладкая, д. 15, ТЦ «Карамель»</li>
              <li>🕒 <strong>Режим работы:</strong> Ежедневно с 10:00 до 22:00</li>
              <li>📞 <strong>Телефон:</strong> +7 (999) 123-45-67</li>
            </ul>
          </div>
          <div className="h-52 rounded-2xl bg-gradient-to-br from-pink-100 via-rose-100 to-amber-100 border border-pink-200 flex flex-col items-center justify-center text-center p-6">
            <span className="text-5xl mb-2">🗺️📍</span>
            <p className="font-bold text-gray-800">Лавка «Мармеладный мир»</p>
            <p className="text-xs text-gray-600 mt-1">5 минут пешком от метро • Бесплатная парковка</p>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-400 py-8 px-6 text-sm">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="font-bold text-white text-base">🎃 Мармеладный мир</div>
          <p>как так вышло. что я? где я?</p>
        </div>
      </footer>
    </>
  );
}
