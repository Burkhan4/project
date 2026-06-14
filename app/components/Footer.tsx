"use client";

import React from "react";

export default function Footer() {
  return (
    <>
      {/* 1. USTKI KO'K BLOK: OBUNA BO'LISH (NEWSLETTER) */}
      <div className="bg-[#2b59c3] text-white py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
          {/* Matn qismi */}
          <div className="text-center lg:text-left max-w-xl">
            <h3 className="text-xl md:text-2xl font-bold mb-2">
              Редкие, но очень полезные письма!
            </h3>
            <p className="text-sm text-blue-100 font-medium">
              Подпишитесь и получите промокод на скидку! Его можно применить ко всем товарам в магазине.
            </p>
          </div>

          {/* Input va Tugma formasi */}
          <form 
            onSubmit={(e) => e.preventDefault()} 
            className="w-full lg:w-auto flex flex-col sm:flex-row items-center gap-3 sm:gap-0 bg-transparent rounded-xl overflow-hidden"
          >
            <input
              type="email"
              placeholder="Ваш e-mail"
              className="w-full sm:w-80 px-5 py-3.5 bg-[#1e44a5] text-white placeholder-blue-300 font-medium rounded-xl sm:rounded-r-none sm:rounded-l-xl outline-none focus:ring-2 focus:ring-blue-400 text-sm"
            />
            <button
              type="submit"
              className="w-full sm:w-auto px-8 py-3.5 bg-[#f6c251] hover:bg-[#e0b043] text-gray-900 font-bold rounded-xl sm:rounded-l-none sm:rounded-r-xl transition-all shadow-md text-sm cursor-pointer whitespace-nowrap"
            >
              Подписаться
            </button>
          </form>
        </div>
      </div>

      {/* 2. ASOSIY TO'Q RANGLI FOOTER */}
      <footer className="bg-[#1f2229] text-gray-300 pt-12 pb-6 px-4">
        <div className="max-w-7xl mx-auto">
          
          {/* Grid sistema: Mobil va Desktopda elementlar tartibi rasmdagidek almashadi */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-12 border-b border-gray-800">
            
            {/* LOGO VA KONTAKTLAR BLOKI (Desktopda 1-ustun, Mobilda esa pastga tushadi) */}
            <div className="flex flex-col gap-5 order-4 lg:order-1 text-center lg:text-left">
              {/* Oq rangli Sportova Logotipi */}
              <div className="flex items-center justify-center lg:justify-start gap-2 text-white">
                <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
                <div className="flex flex-col items-start font-black leading-none uppercase">
                  <span className="text-xl tracking-wider text-white">SPORTova</span>
                  <span className="text-[7px] tracking-[0.25em] text-gray-400 font-semibold mt-0.5">
                    спортивные комплексы
                  </span>
                </div>
              </div>

              {/* Manzil va Aloqa ma'lumotlari */}
              <div className="text-sm space-y-3 mt-2">
                <p className="text-[#f6c251] font-medium leading-relaxed">
                  г. Нижний Новгород, <br /> ул. Народная, 20
                </p>
                <p className="text-lg font-bold text-white tracking-wide">
                  8 (800) 550-22-16
                </p>
                <p className="text-gray-400 hover:text-white transition-colors cursor-pointer">
                  info@sportova.ru
                </p>
              </div>

              {/* Ijtimoiy tarmoqlar (Social Icons) */}
              <div className="flex items-center justify-center lg:justify-start gap-2.5 mt-2">
                {/* VK */}
                <a href="#" className="w-7 h-7 rounded-full bg-[#4c75a3] hover:scale-110 transition-transform flex items-center justify-center text-white text-xs font-bold">VK</a>
                {/* Instagram */}
                <a href="#" className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] hover:scale-110 transition-transform flex items-center justify-center text-white text-xs font-bold">IG</a>
                {/* Telegram */}
                <a href="#" className="w-7 h-7 rounded-full bg-[#24a1de] hover:scale-110 transition-transform flex items-center justify-center text-white text-xs font-bold">TG</a>
                {/* WhatsApp */}
                <a href="#" className="w-7 h-7 rounded-full bg-[#25d366] hover:scale-110 transition-transform flex items-center justify-center text-white text-xs font-bold">WA</a>
                {/* Viber */}
                <a href="#" className="w-7 h-7 rounded-full bg-[#7360f2] hover:scale-110 transition-transform flex items-center justify-center text-white text-xs font-bold">VB</a>
              </div>
            </div>

            {/* KATALOG KATEGORIYALARI (Katta qism) */}
            <div className="order-1 lg:order-2 text-center lg:text-left">
              <h4 className="text-white font-bold text-base mb-4 tracking-wider uppercase lg:normal-case lg:text-lg">
                Каталог
              </h4>
              <ul className="space-y-2.5 text-sm font-medium text-gray-400">
                <li className="hover:text-white transition-colors cursor-pointer">Шведские стенки</li>
                <li className="hover:text-white transition-colors cursor-pointer">Турники</li>
                <li className="hover:text-white transition-colors cursor-pointer">Уличные комплексы</li>
                <li className="hover:text-white transition-colors cursor-pointer">Тяжелая атлетика</li>
                <li className="hover:text-white transition-colors cursor-pointer">Единоборства</li>
                <li className="hover:text-white transition-colors cursor-pointer">Тюбинги</li>
              </ul>
            </div>

            {/* KATALOG DAVOMI (Desktopda alohida ustun, Mobilda ulanib ketadi) */}
            <div className="order-2 lg:order-3 text-center lg:text-left lg:pt-11">
              <ul className="space-y-2.5 text-sm font-medium text-gray-400">
                <li className="hover:text-white transition-colors cursor-pointer">Игровые домики</li>
                <li className="hover:text-white transition-colors cursor-pointer">Фитнес</li>
                <li className="hover:text-white transition-colors cursor-pointer">Скамьи и стойки под штангу</li>
                <li className="hover:text-white transition-colors cursor-pointer">Сухие бассейны</li>
                <li className="hover:text-white transition-colors cursor-pointer">Батуты</li>
                <li className="hover:text-white transition-colors cursor-pointer">Новогодние елки</li>
              </ul>
            </div>

            {/* POLEZNOE (FOYDALI LINKLAR) */}
            <div className="order-3 lg:order-4 text-center lg:text-left">
              <h4 className="text-white font-bold text-base mb-4 tracking-wider uppercase lg:normal-case lg:text-lg">
                Полезное
              </h4>
              <ul className="space-y-2.5 text-sm font-medium text-gray-400">
                <li className="hover:text-white transition-colors cursor-pointer">Обратная связь</li>
                <li className="hover:text-white transition-colors cursor-pointer">Акции и скидки</li>
                <li className="hover:text-white transition-colors cursor-pointer">Доставка и оплата</li>
                <li className="hover:text-white transition-colors cursor-pointer">О нас</li>
                <li className="hover:text-white transition-colors cursor-pointer">Контакты</li>
                <li className="hover:text-white transition-colors cursor-pointer">Политика сайта</li>
              </ul>
            </div>

          </div>

          {/* 3. ENG PASTKI HUQUQIY CHIZIQ */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500 font-medium">
            <div className="hidden lg:block">
              {/* Desktopda logotip tepada bo'lgani uchun bu yerda bo'sh qoldiriladi yoki mualliflik huquqi turadi */}
            </div>
            {/* Mobil telefonda logotip aynan shu yerda copyright tepasida markazda chiqadi */}
            <div className="lg:hidden flex items-center gap-2 text-gray-400 scale-90 mb-1">
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
              <span className="font-black uppercase tracking-wider text-sm">SPORTova</span>
            </div>
            
            <p className="text-center sm:text-right w-full lg:w-auto">
              © ООО «Спортова», 2021
            </p>
          </div>

        </div>
      </footer>
    </>
  );
}