"use client";

import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import {
  ShoppingCart,
  Heart,
  BarChart3,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

type Product = {
  id: string;
  title: string;
  image: string;
  price: string;
  createdAt: string;
};

const FAVORITES_KEY = "favoriteProductIds";
const CART_KEY = "cartProductIds";

function updateLocalStorageIds(key: string, id: string) {
  if (typeof window === "undefined") return;
  const stored = window.localStorage.getItem(key);
  const ids = stored ? (JSON.parse(stored) as string[]) : [];
  if (!ids.includes(id)) {
    ids.push(id);
    window.localStorage.setItem(key, JSON.stringify(ids));
  }
}

function dispatchStorageUpdate() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event("cartFavoritesUpdated"));
}

export default function Home() {
  const [productsData, setProductsData] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const rowRefs = [
    useRef<HTMLDivElement | null>(null),
    useRef<HTMLDivElement | null>(null),
    useRef<HTMLDivElement | null>(null),
  ];

  useEffect(() => {
    const source = axios.CancelToken.source();

    const loadProducts = async () => {
      try {
        const response = await axios.get<
          Array<{
            id: string;
            title: string;
            price: string;
            image: string;
            createdAt: string;
          }>
        >(
          "https://6a3242a17bc5e1c61266cb52.mockapi.io/api/vi/products/products",
          {
            cancelToken: source.token,
          },
        );

        setProductsData(
          response.data.map((item) => ({
            id: item.id,
            title: item.title,
            image: item.image,
            price: item.price,
            createdAt: item.createdAt,
          })),
        );
      } catch (err) {
        if (!axios.isCancel(err)) {
          console.error(err);
          setError("Не удалось загрузить продукты.");
        }
      } finally {
        setLoading(false);
      }
    };

    loadProducts();

    return () => {
      source.cancel("Component unmounted");
    };
  }, []);

  const handleFavorite = (id: string) => {
    updateLocalStorageIds(FAVORITES_KEY, id);
    dispatchStorageUpdate();
  };

  const handleAddCart = (id: string) => {
    updateLocalStorageIds(CART_KEY, id);
    dispatchStorageUpdate();
  };

  const handleScroll = (row: number, direction: "left" | "right") => {
    const container = rowRefs[row]?.current;
    if (container) {
      const scrollAmount = direction === "left" ? -320 : 320;
      container.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const rowSize = Math.ceil(productsData.length / 3);

  return (
    <>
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
                Удобный constructor для создания стенки по вашим желаниям!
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
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4 space-y-12">
          {loading ? (
            <div className="w-full py-20 text-center text-gray-500">
              Загрузка продуктов...
            </div>
          ) : error ? (
            <div className="w-full py-20 text-center text-red-600">{error}</div>
          ) : productsData.length === 0 ? (
            <div className="w-full py-20 text-center text-gray-500">
              Продукты не найдены.
            </div>
          ) : (
            [0, 1, 2].map((row) => {
              const rowProducts = productsData.slice(
                row * rowSize,
                (row + 1) * rowSize,
              );

              return (
                /* SHU YERGA group/row QO'SHILDI – endi tugmalar lentaga hover bo'lganda chiqadi */
                <div key={row} className="relative group/row">
                  {/* Chapga scroll tugmasi */}
                  <div className="absolute -left-5 top-1/2 z-10 -translate-y-1/2 opacity-0 group-hover/row:opacity-100 transition-opacity">
                    <button
                      onClick={() => handleScroll(row, "left")}
                      className="w-11 h-11 rounded-full border border-gray-100 bg-white shadow-md text-orange-500 hover:text-orange-600 flex items-center justify-center cursor-pointer transition-all"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                  </div>

                  {/* O'ngga scroll tugmasi */}
                  <div className="absolute -right-5 top-1/2 z-10 -translate-y-1/2 opacity-0 group-hover/row:opacity-100 transition-opacity">
                    <button
                      onClick={() => handleScroll(row, "right")}
                      className="w-11 h-11 rounded-full border border-gray-100 bg-white shadow-md text-orange-500 hover:text-orange-600 flex items-center justify-center cursor-pointer transition-all"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>
                  </div>

                  {/* Mahsulotlar lenti */}
                  <div
                    ref={rowRefs[row]}
                    className="flex gap-5 overflow-x-auto py-4 px-2 scrollbar-none snap-x snap-mandatory"
                    style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                  >
                    {rowProducts.map((product) => (
                      <div
                        key={product.id}
                        className="group min-w-[260px] max-w-[260px] md:min-w-[280px] md:max-w-[280px] bg-white rounded-2xl p-5 flex flex-col justify-between shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-all duration-300 relative snap-start shrink-0"
                      >
                        {/* Ustiga kelganda chiqadigan Yurak va Solishtirish tugmalari */}
                        <div className="absolute top-4 right-4 flex flex-row gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 z-10">
                          <button
                            onClick={() => handleAddCart(product.id)}
                            className="w-10 h-10 bg-white border border-gray-100 rounded-xl text-gray-400 hover:text-blue-600 shadow-sm flex items-center justify-center cursor-pointer transition-colors"
                            aria-label="Добавить в корзину"
                          >
                            <ShoppingCart className="w-5 h-5 text-blue-600/90" />
                          </button>
                          <button
                            onClick={() => handleFavorite(product.id)}
                            className="w-10 h-10 bg-white border border-gray-100 rounded-xl text-gray-400 hover:text-red-500 shadow-sm flex items-center justify-center cursor-pointer transition-colors"
                            aria-label="Добавить в избранное"
                          >
                            <Heart className="w-5 h-5 text-red-500/80" />
                          </button>
                        </div>

                        {/* Mahsulot rasmi konteyneri */}
                        <div className="w-full h-64 overflow-hidden mb-4 rounded-xl bg-gray-100">
                          <img
                            src={product.image}
                            alt={product.title}
                            className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>

                        {/* Ma'lumotlar qismi */}
                        <div className="flex-1 flex flex-col justify-between">
                          {/* Mahsulot nomi */}
                          <h3 className="text-[15px] text-[#2b5cb3] font-medium hover:text-[#e25a28] transition-colors line-clamp-2 leading-snug min-h-[44px] mb-4 cursor-pointer">
                            {product.title}
                          </h3>

                          {/* Narx va Savat tugmasi */}
                          <div className="flex items-center justify-between pt-2 mt-auto">
                            <div className="flex flex-col">
                              <span className="text-xs text-gray-400 font-normal mb-0.5">
                                {new Date(product.createdAt).toLocaleDateString(
                                  "ru-RU",
                                )}
                              </span>
                              <span className="text-[20px] font-bold text-[#2d323b] whitespace-nowrap">
                                {Number(product.price).toLocaleString("ru-RU")}{" "}
                                ₽
                              </span>
                            </div>

                            {/* Savatcha tugmasi */}
                            <button
                              onClick={() => handleAddCart(product.id)}
                              className="w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 cursor-pointer bg-white border border-gray-100 text-[#e25a28] hover:bg-[#e25a28] hover:text-white shadow-sm hover:shadow-md"
                              aria-label="Добавить в корзину"
                            >
                              <ShoppingCart className="w-5 h-5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>
    </>
  );
}
