"use client";

import React, { useRef } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ShoppingCart,
  Heart,
  BarChart3,
} from "lucide-react";

// Mahsulotlar ma'lumotlar bazasi massivi
const productsData = [
  {
    id: 1,
    category: "Шведские стенки",
    title: "Шведская стенка Р-19 (Цвет: Белый)",
    price: "14 980 ₽",
    oldPrice: null,
    img: "/products/product-1.png",
    isAction: false,
  },
  {
    id: 2,
    category: "Шведские стенки",
    title: "Шведская стенка Р-3 (Цвет: Антик Серебро)",
    price: "7 990 ₽",
    oldPrice: "11 320 ₽",
    img: "/products/product-2.png",
    isAction: true,
  },
  {
    id: 3,
    category: "Шведские стенки",
    title: "Шведская стенка Р-4 (Цвет: Светофор)",
    price: "10 990 ₽",
    oldPrice: "14 990 ₽",
    img: "/products/product-3.png",
    isAction: false,
  },
  {
    id: 4,
    category: "Шведские стенки",
    title: "Шведская стенка Р-19 (Цвет: Антик серебро)",
    price: "14 980 ₽",
    oldPrice: null,
    img: "/products/product-4.png",
    isAction: false,
  },
  {
    id: 5,
    category: "Уличные спортивные комплексы",
    title: "УСК Богатырь Romana, качели гнездо Romana",
    price: "27 590 ₽",
    oldPrice: null,
    img: "/products/product-5.png",
    isAction: false,
  },
  {
    id: 6,
    category: "Уличные спортивные комплексы",
    title: 'Спортивный детский комплекс "Юниор-Плюс"...',
    price: "15 990 ₽",
    oldPrice: "18 500 ₽",
    img: "/products/product-6.png",
    isAction: false,
  },
  {
    id: 7,
    category: "Уличные спортивные комплексы",
    title: "Детский уличный спортивный комплекс «Юниор» (с сеткой)...",
    price: "19 490 ₽",
    oldPrice: "23 800 ₽",
    img: "/products/product-7.png",
    isAction: false,
  },
  {
    id: 8,
    category: "Уличные спортивные комплексы",
    title: "Уличный спортивный турник Романа",
    price: "22 990 ₽",
    oldPrice: null,
    img: "/products/product-8.png",
    isAction: false,
  },
  {
    id: 9,
    category: "Тяжелая атлетика",
    title: "Гантель разборная стальная (гриф + блины) 15 кг",
    price: "1 920 ₽",
    oldPrice: null,
    img: "/products/product-9.png",
    isAction: false,
  },
  {
    id: 10,
    category: "Тяжелая атлетика",
    title: "Гантель разборная (гриф + блины) 24,1 кг",
    price: "4 260 ₽",
    oldPrice: "6 200 ₽",
    img: "/products/product-10.png",
    isAction: false,
  },
  {
    id: 11,
    category: "Тяжелая атлетика",
    title: "Гантель разборная (гриф + блины) 26,6 кг",
    price: "4 260 ₽",
    oldPrice: "5 500 ₽",
    img: "/products/product-11.png",
    isAction: false,
  },
  {
    id: 12,
    category: "Тяжелая атлетика",
    title: "Гиря «Горилла» 16,0 кг",
    price: "5 990 ₽",
    oldPrice: null,
    img: "/products/product-12.png",
    isAction: false,
  },
];

export default function Home() {
  const categories = [
    "Шведские стенки",
    "Уличные спортивные комплексы",
    "Тяжелая атлетика",
  ];

  // Har bir kategoriya slayderi uchun referenslar hooki (типизировано)
  const scrollRefs: Record<string, React.RefObject<HTMLDivElement | null>> = {
    "Шведские стенки": useRef<HTMLDivElement | null>(null),
    "Уличные спортивные комплексы": useRef<HTMLDivElement | null>(null),
    "Тяжелая атлетика": useRef<HTMLDivElement | null>(null),
  };

  // Slayderni o'ngga/chapga jildirish funksiyasi (типизировано)
  const handleScroll = (category: string, direction: "left" | "right") => {
    const container = scrollRefs[category]?.current;
    if (container) {
      const scrollAmount = direction === "left" ? -300 : 300;
      container.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <>
      {" "}
      {/* <--- BIRINCHI XATO SHU YERDA EDI, FRAGMENT BILAN O'RAB QO'YDIK */}
      {/* 1-SECTION: BANNERLAR */}
      <section className="max-w-7xl mx-auto px-4 py-6 bg-[#f7fafc]">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Asosiy katta banner */}
          <div
            className="lg:col-span-2 rounded-2xl overflow-hidden bg-cover bg-center min-h-100 md:min-h-112.5 flex flex-col justify-between p-6 md:p-10 relative group"
            style={{ backgroundImage: "url('/header-mini1.png')" }}
          >
            <div className="max-w-md z-10">
              <h1 className="text-3xl md:text-4xl font-extrabold text-blue-800 leading-tight mb-4">
                Соберите шведскую стенку по своему желанию!
              </h1>
              <p className="text-sm md:text-base text-gray-600 font-medium leading-relaxed mb-8 hidden md:block">
                Проснувшись однажды утром после беспокойного сна, Грегор Замза
                обнаружил, что он у себя в постели превратился в страшное
                насекомое.
              </p>
              <p className="text-sm text-gray-600 font-medium leading-relaxed mb-8 md:hidden">
                Удобный конструктор для создания стенки по вашим желаниям!
              </p>
              <button className="px-6 py-3.5 bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white font-bold rounded-xl shadow-md transition-all transform active:scale-95 text-sm cursor-pointer">
                Перейти в ...
              </button>
            </div>

            <div className="w-full flex flex-col gap-4 z-10 mt-auto">
              <div className="flex items-center justify-center lg:justify-start gap-4 md:absolute md:bottom-10 md:right-10">
                <button className="w-10 h-10 rounded-full bg-gray-300/70 hover:bg-gray-300 text-white flex items-center justify-center transition cursor-pointer">
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <span className="text-sm font-bold text-gray-700">1 / 8</span>
                <button className="w-10 h-10 rounded-full bg-gray-300/70 hover:bg-gray-300 text-white flex items-center justify-center transition cursor-pointer">
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gray-200/50">
                <div className="w-[12.5%] h-full bg-blue-600 transition-all duration-300"></div>
              </div>
            </div>
          </div>

          {/* O'ng tarafdagi ikkita kichik banner */}
          <div className="flex flex-col gap-4">
            <div
              className="rounded-2xl overflow-hidden bg-cover bg-center min-h-50 flex flex-col justify-between p-6 relative"
              style={{ backgroundImage: "url('/header-mini2.png')" }}
            >
              <div className="max-w-50 z-10">
                <h3 className="text-lg font-bold text-gray-900 leading-snug mb-2">
                  Собственное швейное производство
                </h3>
                <p className="text-xs text-gray-500 font-medium">
                  Приглашаем к сотрудничеству
                </p>
              </div>
              <button className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1 mt-auto z-10 text-left cursor-pointer">
                <span>Подробнее</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div
              className="rounded-2xl overflow-hidden bg-cover bg-center min-h-50 flex flex-col justify-between p-6 relative"
              style={{ backgroundImage: "url('/header-mini3.png')" }}
            >
              <div className="max-w-55 z-10">
                <h3 className="text-lg font-bold text-gray-900 leading-snug mb-2">
                  Посетите наш шоу-рум!
                </h3>
                <p className="text-xs text-gray-500 font-medium leading-relaxed">
                  Н.Новгород, ул.Народная 20 <br />
                  Ежедневно с 9:00 до 19:00
                </p>
              </div>
              <button className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1 mt-auto z-10 text-left cursor-pointer">
                <span>Подробнее</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>
      {/* 2-SECTION: MAHSULOTLAR (PRODUCT SHOWCASE) */}
      <section className="max-w-7xl mx-auto px-4 py-8  flex flex-col gap-12">
        {categories.map((category) => {
          const filteredProducts = productsData.filter(
            (p) => p.category === category,
          );

          return (
            <div key={category} className="relative group">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl md:text-2xl font-extrabold text-[#2d3748] tracking-tight">
                  {category}
                </h2>
                <div className="hidden md:flex items-center gap-2">
                  <button
                    onClick={() => handleScroll(category, "left")}
                    className="w-8 h-8 rounded-full border border-gray-200 bg-white hover:bg-gray-50 flex items-center justify-center text-gray-500 shadow-sm cursor-pointer transition"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleScroll(category, "right")}
                    className="w-8 h-8 rounded-full border border-gray-200 bg-white hover:bg-gray-50 flex items-center justify-center text-gray-500 shadow-sm cursor-pointer transition"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div
                ref={scrollRefs[category]}
                className="flex gap-4 overflow-x-auto md:overflow-x-hidden scrollbar-none pb-4 snap-x snap-mandatory"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              >
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="min-w-60 max-w-70 md:min-w-67.5 bg-white rounded-2xl border border-gray-100 p-4 flex flex-col justify-between shadow-sm hover:shadow-md transition-all relative snap-start shrink-0 group/card"
                  >
                    <div className="absolute top-3 right-3 hidden md:flex md:flex-col gap-2 opacity-0 group-hover/card:opacity-100 transition-opacity z-10">
                      <button className="p-1.5 bg-white border border-gray-200 rounded-full text-gray-400 hover:text-blue-600 shadow-sm cursor-pointer">
                        <BarChart3 className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 bg-white border border-gray-200 rounded-full text-gray-400 hover:text-red-500 shadow-sm cursor-pointer">
                        <Heart className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="w-full h-44 flex items-center justify-center overflow-hidden mb-4 rounded-xl bg-white mix-blend-multiply">
                      <img
                        src={product.img}
                        alt={product.title}
                        className="max-h-full max-w-full object-contain transform group-hover/card:scale-105 transition-transform duration-300"
                      />
                    </div>

                    <div className="flex-1 flex flex-col justify-between">
                      <h3 className="text-xs md:text-sm text-blue-900 font-medium hover:text-orange-500 transition-colors line-clamp-2 leading-tight min-h-9 mb-3 cursor-pointer">
                        {product.title}
                      </h3>

                      <div className="flex items-center justify-between mt-auto pt-2">
                        <div className="flex flex-col">
                          {product.oldPrice && (
                            <span className="text-[10px] md:text-xs text-gray-400 line-through font-medium leading-none mb-0.5">
                              {product.oldPrice}
                            </span>
                          )}
                          <span
                            className={`text-base md:text-lg font-extrabold ${product.isAction ? "text-orange-600" : "text-gray-900"}`}
                          >
                            {product.price}
                          </span>
                        </div>

                        <button
                          className={`w-9 h-9 md:w-10 md:h-10 rounded-xl flex items-center justify-center transition-all cursor-pointer shadow-sm
                            ${
                              product.isAction
                                ? "bg-orange-600 text-white hover:bg-orange-700"
                                : "bg-orange-50 text-orange-600 border border-orange-100 hover:bg-orange-600 hover:text-white"
                            }`}
                        >
                          <ShoppingCart className="w-4 h-4 md:w-5 md:h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="md:hidden absolute top-1/2 right-0 w-4 h-24 bg-linear-to-l from-gray-100/50 to-transparent pointer-events-none transform -translate-y-1/2" />
            </div>
          );
        })}
      </section>
    </>
  );
}
