"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Search, 
  Heart, 
  BarChart3, 
  ShoppingCart, 
  Menu, 
  X, 
  ChevronDown, 
  Percent, 
  MapPin 
} from "lucide-react";

export default function NavBar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Navigatsiya linklari ro'yxati
  const menuItems = [
    { name: "Шведские стенки", href: "/shvedskie-stenki" },
    { name: "Уличные комплексы", href: "/ulichnie-kompleksi" },
    { name: "Турники", href: "/turniki" },
    { name: "Тяжелая атлетика", href: "/tyajelaya-atletika" },
  ];

  // Tepadagi kichik yordamchi menyu
  const topLinks = [
    { name: "Акции", href: "/akcii", highlight: true },
    { name: "Как заказать", href: "/kak-zakazat" },
    { name: "О компании", href: "/o-kompanii" },
    { name: "Доставка и Оплата", href: "/dostavka" },
    { name: "Гарантии", href: "/garantii" },
    { name: "Контакты", href: "/kontakti" },
  ];

  return (
    <header className="w-full bg-white font-sans text-sm">
      {/* 1. ENG TEPADAGI STR定量A (Faqat Desktop uchun) */}
      <div className="hidden lg:block border-b border-gray-100 bg-gray-50 text-gray-600 py-2 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-xs">
          {/* Shaxar */}
          <div className="flex items-center gap-1 text-blue-600 font-medium">
            <MapPin className="w-3.5 h-3.5 text-blue-600" />
            <span>Нижний Новгород</span>
          </div>
          {/* Sahifalar */}
          <div className="flex items-center gap-6">
            {topLinks.map((link, idx) => (
              <Link 
                key={idx} 
                href={link.href} 
                className={`hover:text-gray-900 transition-colors ${link.highlight ? "text-orange-600 font-semibold" : ""}`}
              >
                {link.name}
              </Link>
            ))}
          </div>
          {/* Telefon raqam */}
          <div className="flex items-center gap-4">
            <span className="text-gray-900 font-bold">8 800 550-22-16</span>
            <button className="text-blue-600 hover:underline cursor-pointer">Заказать звонок</button>
          </div>
        </div>
      </div>

      {/* 2. ASOSIY LOGOTIP VA QIDIRUV QATORI */}
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
        {/* Logotip qismi */}
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <div>
            <img src="/Logo.svg" alt="" />
          </div>
        </Link>

        {/* Qidiruv inputi (Faqat Desktop) */}
        <div className="hidden md:flex flex-1 max-w-xl relative">
          <input
            type="text"
            placeholder="Поиск по сайту"
            className="w-full pl-11 pr-4 py-2 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 text-sm transition-all"
          />
          <Search className="w-5 h-5 text-blue-500 absolute left-4 top-1/2 -translate-y-1/2" />
        </div>

        {/* O'ng tarafdagi tugmalar (Faqat Desktop) */}
        <div className="hidden md:flex items-center gap-3">
          <button className="p-2.5 text-gray-400 hover:text-blue-600 border border-gray-200 rounded-xl hover:bg-gray-50 transition cursor-pointer">
            <Heart className="w-5 h-5" />
          </button>
          <button className="p-2.5 text-gray-400 hover:text-blue-600 border border-gray-200 rounded-xl hover:bg-gray-50 transition cursor-pointer">
            <BarChart3 className="w-5 h-5" />
          </button>
          <button className="flex items-center gap-3 px-4 py-2 border border-gray-200 rounded-xl text-left hover:bg-gray-50 transition cursor-pointer">
            <ShoppingCart className="w-5 h-5 text-gray-500" />
            <div>
              <div className="text-xs font-bold text-gray-800 leading-none">Корзина (0)</div>
              <span className="text-[10px] text-gray-400">Нет товаров</span>
            </div>
          </button>
        </div>

        {/* Burger Menu (Faqat Mobil va Planshet uchun ikkinchi rasmga mos) */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-blue-600 border border-gray-200 rounded-xl hover:bg-gray-50 transition cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* 3. KO'K MENYU STR定量A (Desktop & Mobil uchun dinamik) */}
      <div className="w-full bg-blue-600 text-white shadow-inner">
        {/* Desktop ko'rinishi */}
        <div className="hidden md:flex max-w-7xl mx-auto items-center">
          {/* Katalog товаров tugmasi */}
          <button className="flex items-center gap-3 px-6 py-3 bg-blue-800 font-bold tracking-wide text-sm hover:bg-blue-900 transition cursor-pointer">
            <Menu className="w-4 h-4" />
            <span>Каталог товаров</span>
            <ChevronDown className="w-4 h-4 opacity-70" />
          </button>

          {/* Asosiy kategoriyalar */}
          <nav className="flex items-center flex-1 px-4 gap-6 font-medium">
            {menuItems.map((item, idx) => (
              <Link key={idx} href={item.href} className="hover:text-orange-200 py-3 transition-colors text-xs lg:text-sm">
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Chegirmali mahsulotlar */}
          <Link href="/sale" className="flex items-center gap-2 px-6 py-3 text-yellow-300 font-bold hover:text-yellow-400 transition-colors text-xs lg:text-sm">
            <Percent className="w-4 h-4" />
            <span>Товары со скидкой</span>
          </Link>
        </div>

        {/* Mobil ko'rinish uchun Katalog qatori (Ikkinchi rasmdagi kabi) */}
        <div className="md:hidden w-full flex items-center justify-between px-6 py-3 bg-blue-700 font-bold tracking-widest text-xs uppercase cursor-pointer" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          <ChevronDown className={`w-4 h-4 transition-transform ${mobileMenuOpen ? "rotate-180" : ""}`} />
          <span>Каталог товаров</span>
          <ChevronDown className={`w-4 h-4 transition-transform ${mobileMenuOpen ? "rotate-180" : ""}`} />
        </div>
      </div>

      {/* 4. MOBIL BURGER MENYU POPUP-I (Bosilganda kompyuterdagi barcha ma'lumotlar chiqadi) */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-200 px-4 py-4 flex flex-col gap-4 animate-fadeIn">
          {/* Mobil qidiruv tizimi */}
          <div className="relative">
            <input
              type="text"
              placeholder="Поиск по сайту"
              className="w-full pl-11 pr-4 py-2 border border-gray-200 rounded-xl text-sm"
            />
            <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
          </div>

          {/* Asosiy kategoriyalar ro'yxati */}
          <div className="flex flex-col gap-2.5 font-semibold text-gray-800 text-sm border-b border-gray-100 pb-4">
            <div className="text-blue-600 font-bold uppercase text-xs tracking-wider mb-1">Категории:</div>
            {menuItems.map((item, idx) => (
              <Link key={idx} href={item.href} onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-blue-600 transition-colors">
                {item.name}
              </Link>
            ))}
            <Link href="/sale" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 py-1.5 text-orange-600 font-bold">
              <Percent className="w-4 h-4" />
              <span>Товары со скидкой</span>
            </Link>
          </div>

          {/* Kichik yordamchi sahifalar ro'yxati */}
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-gray-500 border-b border-gray-100 pb-4">
            {topLinks.map((link, idx) => (
              <Link key={idx} href={link.href} onClick={() => setMobileMenuOpen(false)} className={link.highlight ? "text-orange-500 font-bold" : ""}>
                {link.name}
              </Link>
            ))}
          </div>

          {/* Savatcha va Tanlanganlar (Mobil versiya) */}
          <div className="grid grid-cols-3 gap-2 text-center text-xs text-gray-600">
            <button className="flex flex-col items-center gap-1 p-2 border border-gray-100 rounded-xl bg-gray-50">
              <Heart className="w-5 h-5 text-gray-500" />
              <span>Избранное</span>
            </button>
            <button className="flex flex-col items-center gap-1 p-2 border border-gray-100 rounded-xl bg-gray-50">
              <BarChart3 className="w-5 h-5 text-gray-500" />
              <span>Сравнение</span>
            </button>
            <button className="flex flex-col items-center gap-1 p-2 border border-gray-100 rounded-xl bg-blue-50 text-blue-700 font-bold">
              <ShoppingCart className="w-5 h-5 text-blue-600" />
              <span>Корзина (0)</span>
            </button>
          </div>

          {/* Telefon va Aloqa */}
          <div className="flex flex-col items-center gap-1 pt-2">
            <span className="text-base font-bold text-gray-900">8 800 550-22-16</span>
            <span className="text-xs text-blue-600 underline">Заказать звонок</span>
            <div className="flex items-center gap-1 text-xs text-gray-500 mt-2">
              <MapPin className="w-3.5 h-3.5 text-blue-600" />
              <span>Нижний Новгород</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}