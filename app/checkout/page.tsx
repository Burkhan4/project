"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import { 
  ShoppingCart, 
  CreditCard, 
  ChevronLeft, 
  CheckCircle2, 
  Wallet, 
  AlertCircle, 
  Trash2,
  Lock
} from "lucide-react";

type ProductItem = {
  id: string;
  title: string;
  price: string;
  image: string;
};

const CART_KEY = "cartProductIds";

export default function CheckoutPage() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<string | null>(null);
  const [cartIds, setCartIds] = useState<string[]>([]);
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Form states
  const [paymentMethod, setPaymentMethod] = useState<"card" | "cash" | "sbp">("card");
  const [submitting, setSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  // 1. Check Auth & Load Cart IDs
  useEffect(() => {
    if (typeof window !== "undefined") {
      const user = window.localStorage.getItem("currentUser");
      if (!user) {
        // Not authorized -> redirect to login page
        router.replace("/login?redirect=/checkout");
        return;
      }
      setCurrentUser(user);

      const storedCart = window.localStorage.getItem(CART_KEY);
      const ids = storedCart ? (JSON.parse(storedCart) as string[]) : [];
      setCartIds(ids);
    }
  }, [router]);

  // 2. Fetch cart products details
  useEffect(() => {
    if (currentUser === null || cartIds.length === 0) {
      if (currentUser !== null) {
        setLoading(false);
      }
      return;
    }

    const fetchProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        const uniqueIds = Array.from(new Set(cartIds));
        const responses = await Promise.all(
          uniqueIds.map((id) =>
            axios
              .get<ProductItem>(`https://6a3242a17bc5e1c61266cb52.mockapi.io/api/vi/products/products/${id}`)
              .then((res) => res.data)
          )
        );
        setProducts(responses);
      } catch (err) {
        console.error(err);
        setError("Не удалось загрузить данные товаров из корзины. Пожалуйста, попробуйте позже.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [cartIds, currentUser]);

  // Handle removing item from cart
  const handleRemoveItem = (idToRemove: string) => {
    const updatedIds = cartIds.filter((id) => id !== idToRemove);
    setCartIds(updatedIds);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(CART_KEY, JSON.stringify(updatedIds));
      window.dispatchEvent(new Event("cartFavoritesUpdated"));
    }
    setProducts(products.filter((p) => p.id !== idToRemove));
  };

  // Submit Order
  const handlePlaceOrder = async () => {
    if (products.length === 0 || !currentUser) return;

    setSubmitting(true);
    setError(null);

    try {
      // Create a POST request for each item in the cart as specified by the schema
      await Promise.all(
        products.map((product) => {
          const payload = {
            createdAt: new Date().toISOString(),
            title: product.title,
            price: product.price,
            image: product.image,
            username: currentUser,
            paymentMethod: paymentMethod, // optional tracking field
          };

          return axios.post(
            "https://6a3242a17bc5e1c61266cb52.mockapi.io/api/vi/products/orders",
            payload
          );
        })
      );

      // Order success steps
      setOrderSuccess(true);
      if (typeof window !== "undefined") {
        window.localStorage.setItem(CART_KEY, JSON.stringify([]));
        window.dispatchEvent(new Event("cartFavoritesUpdated"));
      }
    } catch (err) {
      console.error(err);
      setError("Произошла ошибка при оформлении заказа. Пожалуйста, попробуйте еще раз.");
    } finally {
      setSubmitting(false);
    }
  };

  // Calculate order total
  const totalPrice = products.reduce((sum, item) => sum + Number(item.price), 0);

  // Success screen
  if (orderSuccess) {
    return (
      <div className="max-w-2xl mx-auto py-16 px-4 text-center animate-fadeIn">
        <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-100">
          <CheckCircle2 className="w-10 h-10 text-green-600 animate-scaleIn" />
        </div>
        <h1 className="text-3xl font-extrabold text-gray-900 leading-tight">Заказ успешно оформлен!</h1>
        <p className="text-sm text-gray-500 mt-3 max-w-md mx-auto leading-relaxed">
          Спасибо за покупку, <span className="font-semibold text-gray-800">{currentUser}</span>! Наш менеджер свяжется с вами в ближайшее время для подтверждения доставки.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl transition-all shadow-md text-sm cursor-pointer"
          >
            Вернуться на главную
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Back to Catalog */}
      <Link 
        href="/" 
        className="inline-flex items-center gap-2 text-xs text-gray-500 hover:text-blue-600 transition mb-6"
      >
        <ChevronLeft className="w-4 h-4" />
        <span>Вернуться к покупкам</span>
      </Link>

      <h1 className="text-3xl font-extrabold text-gray-900 leading-tight mb-8">Оформление заказа</h1>

      {loading ? (
        <div className="py-20 text-center">
          <div className="w-10 h-10 border-3 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-sm text-gray-500">Загрузка данных заказа...</p>
        </div>
      ) : error ? (
        <div className="max-w-xl mx-auto py-12 px-6 rounded-3xl bg-red-50 text-center border border-red-100">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <p className="text-red-700 font-medium text-sm">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-5 py-2.5 bg-white border border-red-200 text-red-700 text-xs font-semibold rounded-xl hover:bg-red-50 transition cursor-pointer"
          >
            Попробовать снова
          </button>
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-20 bg-gray-50/50 rounded-3xl border border-gray-100 p-8">
          <ShoppingCart className="w-14 h-14 text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-800">Ваша корзина пуста</h2>
          <p className="text-xs text-gray-500 mt-2 max-w-sm mx-auto leading-relaxed">
            Похоже, вы ещё не добавили товары в корзину. Добавьте понравившиеся шведские стенки или спортивное оборудование на главной странице.
          </p>
          <Link
            href="/"
            className="inline-block mt-6 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl shadow-md transition text-sm cursor-pointer"
          >
            Перейти в каталог
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Left Columns - Form details */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* 1. Items Section */}
            <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.01)]">
              <h2 className="text-lg font-bold text-gray-900 mb-5 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 text-xs flex items-center justify-center font-bold">1</span>
                <span>Выбранные товары</span>
              </h2>
              <div className="divide-y divide-gray-100">
                {products.map((item) => (
                  <div key={item.id} className="flex gap-4 py-4 first:pt-0 last:pb-0 items-center justify-between">
                    <div className="flex gap-4 items-center">
                      <div className="h-16 w-16 overflow-hidden rounded-2xl bg-gray-100 border border-gray-100 shrink-0">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-full w-full object-cover object-center"
                        />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-semibold text-gray-900 line-clamp-1 leading-tight mb-1">{item.title}</h3>
                        <p className="text-xs text-gray-400">ID: {item.id}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-6">
                      <span className="text-sm font-bold text-gray-800 whitespace-nowrap">
                        {Number(item.price).toLocaleString("ru-RU")} ₽
                      </span>
                      <button
                        onClick={() => handleRemoveItem(item.id)}
                        className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition cursor-pointer"
                        title="Удалить из заказа"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Payment Method Selector */}
            <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.01)]">
              <h2 className="text-lg font-bold text-gray-900 mb-5 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 text-xs flex items-center justify-center font-bold">2</span>
                <span>Способ оплаты</span>
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Card payment */}
                <div
                  onClick={() => setPaymentMethod("card")}
                  className={`p-4 border rounded-2xl cursor-pointer transition-all flex flex-col justify-between min-h-32 hover:border-blue-500 ${
                    paymentMethod === "card"
                      ? "border-blue-500 bg-blue-50/20 ring-1 ring-blue-500"
                      : "border-gray-100 bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className={`p-2.5 rounded-xl ${paymentMethod === "card" ? "bg-blue-100 text-blue-700" : "bg-gray-50 text-gray-500"}`}>
                      <CreditCard className="w-5 h-5" />
                    </div>
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${paymentMethod === "card" ? "border-blue-600" : "border-gray-300"}`}>
                      {paymentMethod === "card" && <div className="w-2 h-2 rounded-full bg-blue-600"></div>}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-900">Картой на сайте</h3>
                    <p className="text-[10px] text-gray-400 mt-1 leading-snug">Visa, MasterCard, МИР</p>
                  </div>
                </div>

                {/* SBP payment */}
                <div
                  onClick={() => setPaymentMethod("sbp")}
                  className={`p-4 border rounded-2xl cursor-pointer transition-all flex flex-col justify-between min-h-32 hover:border-blue-500 ${
                    paymentMethod === "sbp"
                      ? "border-blue-500 bg-blue-50/20 ring-1 ring-blue-500"
                      : "border-gray-100 bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className={`p-2.5 rounded-xl ${paymentMethod === "sbp" ? "bg-blue-100 text-blue-700" : "bg-gray-50 text-gray-500"}`}>
                      <Wallet className="w-5 h-5" />
                    </div>
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${paymentMethod === "sbp" ? "border-blue-600" : "border-gray-300"}`}>
                      {paymentMethod === "sbp" && <div className="w-2 h-2 rounded-full bg-blue-600"></div>}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-900">Система быстрых платежей</h3>
                    <p className="text-[10px] text-gray-400 mt-1 leading-snug">Оплата по QR-коду (СБП)</p>
                  </div>
                </div>

                {/* Cash payment */}
                <div
                  onClick={() => setPaymentMethod("cash")}
                  className={`p-4 border rounded-2xl cursor-pointer transition-all flex flex-col justify-between min-h-32 hover:border-blue-500 ${
                    paymentMethod === "cash"
                      ? "border-blue-500 bg-blue-50/20 ring-1 ring-blue-500"
                      : "border-gray-100 bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className={`p-2.5 rounded-xl ${paymentMethod === "cash" ? "bg-blue-100 text-blue-700" : "bg-gray-50 text-gray-500"}`}>
                      <Wallet className="w-5 h-5" />
                    </div>
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${paymentMethod === "cash" ? "border-blue-600" : "border-gray-300"}`}>
                      {paymentMethod === "cash" && <div className="w-2 h-2 rounded-full bg-blue-600"></div>}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-900">При получении</h3>
                    <p className="text-[10px] text-gray-400 mt-1 leading-snug">Наличными или картой курьеру</p>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column - Sticky Order Summary */}
          <div className="lg:col-span-1 lg:sticky lg:top-6">
            <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-[0_4px_25px_rgba(0,0,0,0.02)]">
              <h2 className="text-lg font-bold text-gray-900 mb-5 pb-4 border-b border-gray-100">Итого</h2>
              
              <div className="space-y-3.5 mb-6 text-sm">
                <div className="flex justify-between text-gray-500">
                  <span>Товары ({products.length} шт.)</span>
                  <span className="font-semibold text-gray-800">{totalPrice.toLocaleString("ru-RU")} ₽</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Доставка</span>
                  <span className="text-green-600 font-semibold">Бесплатно</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Способ оплаты</span>
                  <span className="font-semibold text-gray-800">
                    {paymentMethod === "card" && "Картой онлайн"}
                    {paymentMethod === "sbp" && "По QR-коду СБП"}
                    {paymentMethod === "cash" && "При получении"}
                  </span>
                </div>
                <div className="border-t border-gray-100 pt-4 mt-2 flex justify-between items-baseline">
                  <span className="text-base font-bold text-gray-900">К оплате</span>
                  <span className="text-2xl font-extrabold text-blue-600">{totalPrice.toLocaleString("ru-RU")} ₽</span>
                </div>
              </div>

              {/* Security info */}
              <div className="flex items-center gap-2 p-3 rounded-2xl bg-gray-50 border border-gray-100 text-[10px] text-gray-500 mb-5 leading-normal">
                <Lock className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Безопасная оплата. Ваши персональные данные защищены в соответствии с ФЗ-152.</span>
              </div>

              {/* Order Button */}
              <button
                onClick={handlePlaceOrder}
                disabled={submitting || products.length === 0}
                className="w-full flex items-center justify-center gap-2 py-4 bg-[#e25a28] hover:bg-[#c94e21] text-white font-bold rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 transform active:scale-98 text-sm cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
              >
                {submitting ? (
                  <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                ) : (
                  <span>Оформить заказ</span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
