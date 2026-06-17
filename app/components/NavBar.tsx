"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "axios";
import { 
  Search, 
  Heart, 
  BarChart3, 
  ShoppingCart, 
  Menu, 
  X, 
  ChevronDown, 
  Percent, 
  MapPin,
  User,
  LogOut,
  Trash2
} from "lucide-react";

type ProductItem = {
  id: string;
  title: string;
  price: string;
  image: string;
};

const FAVORITES_KEY = "favoriteProductIds";
const CART_KEY = "cartProductIds";

function getLocalStorageIds(key: string) {
  if (typeof window === "undefined") return [] as string[];
  try {
    return JSON.parse(window.localStorage.getItem(key) || "[]") as string[];
  } catch {
    return [];
  }
}

export default function NavBar() {
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [favoriteCount, setFavoriteCount] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"cart" | "favorites">("cart");
  const [drawerItems, setDrawerItems] = useState<ProductItem[]>([]);
  const [drawerLoading, setDrawerLoading] = useState(false);
  const [currentUser, setCurrentUser] = useState<string | null>(null);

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

  const refreshCounts = () => {
    setCartCount(getLocalStorageIds(CART_KEY).length);
    setFavoriteCount(getLocalStorageIds(FAVORITES_KEY).length);
  };

  useEffect(() => {
    refreshCounts();
    if (typeof window !== "undefined") {
      setCurrentUser(window.localStorage.getItem("currentUser"));
    }

    const onStorageUpdate = () => {
      refreshCounts();
      if (typeof window !== "undefined") {
        setCurrentUser(window.localStorage.getItem("currentUser"));
      }
    };

    window.addEventListener("storage", onStorageUpdate);
    window.addEventListener("cartFavoritesUpdated", onStorageUpdate as EventListener);
    window.addEventListener("userAuthUpdated", onStorageUpdate as EventListener);

    return () => {
      window.removeEventListener("storage", onStorageUpdate);
      window.removeEventListener("cartFavoritesUpdated", onStorageUpdate as EventListener);
      window.removeEventListener("userAuthUpdated", onStorageUpdate as EventListener);
    };
  }, []);

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem("currentUser");
      window.dispatchEvent(new Event("userAuthUpdated"));
    }
  };

  const handleCheckoutClick = () => {
    setDrawerOpen(false);
    if (typeof window !== "undefined") {
      const user = window.localStorage.getItem("currentUser");
      if (!user) {
        router.push("/login?redirect=/checkout");
      } else {
        router.push("/checkout");
      }
    }
  };

  const handleRemoveDrawerItem = (id: string) => {
    if (typeof window !== "undefined") {
      const key = activeTab === "cart" ? CART_KEY : FAVORITES_KEY;
      const storedIds = getLocalStorageIds(key);
      const updatedIds = storedIds.filter((itemId) => itemId !== id);
      window.localStorage.setItem(key, JSON.stringify(updatedIds));
      window.dispatchEvent(new Event("cartFavoritesUpdated"));
      setDrawerItems(drawerItems.filter((item) => item.id !== id));
    }
  };

  const fetchDrawerItems = async (tab: "cart" | "favorites") => {
    const ids = Array.from(new Set(getLocalStorageIds(tab === "cart" ? CART_KEY : FAVORITES_KEY)));
    if (ids.length === 0) {
      setDrawerItems([]);
      return;
    }

    setDrawerLoading(true);
    try {
      const responses = await Promise.all(
        ids.map((id) =>
          axios
            .get<ProductItem>(`https://6a3242a17bc5e1c61266cb52.mockapi.io/api/vi/products/products/${id}`)
            .then((res) => res.data),
        ),
      );
      setDrawerItems(responses);
    } catch (err) {
      console.error(err);
      setDrawerItems([]);
    } finally {
      setDrawerLoading(false);
    }
  };

  const openDrawer = async (tab: "cart" | "favorites") => {
    setActiveTab(tab);
    setDrawerOpen(true);
    await fetchDrawerItems(tab);
  };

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
            {currentUser ? (
              <div className="flex items-center gap-2 px-3 py-1.5 border border-gray-200 rounded-xl bg-gray-50 text-gray-700 min-h-[42px]">
                <User className="w-5 h-5 text-blue-600 shrink-0" />
                <div className="text-left leading-tight">
                  <div className="font-semibold text-xs text-gray-900 max-w-[100px] truncate">{currentUser}</div>
                  <button 
                    onClick={handleLogout}
                    className="text-[10px] text-red-500 hover:text-red-700 flex items-center gap-0.5 mt-0.5 cursor-pointer font-medium"
                  >
                    <LogOut className="w-3 h-3" />
                    Выйти
                  </button>
                </div>
              </div>
            ) : (
              <Link
                href="/login"
                className="flex items-center gap-2 px-3.5 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 transition cursor-pointer text-gray-700 font-semibold min-h-[42px]"
              >
                <User className="w-5 h-5 text-gray-400" />
                <span>Войти</span>
              </Link>
            )}
            <button
              onClick={() => openDrawer("favorites")}
              className="relative p-2.5 text-gray-400 hover:text-blue-600 border border-gray-200 rounded-xl hover:bg-gray-50 transition cursor-pointer"
              aria-label="Открыть избранное"
            >
              <Heart className="w-5 h-5" />
              {favoriteCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-4 rounded-full bg-orange-500 text-white text-[10px] font-semibold flex items-center justify-center px-1">
                  {favoriteCount}
                </span>
              )}
            </button>
            <button className="p-2.5 text-gray-400 hover:text-blue-600 border border-gray-200 rounded-xl hover:bg-gray-50 transition cursor-pointer">
              <BarChart3 className="w-5 h-5" />
            </button>
            <button
              onClick={() => openDrawer("cart")}
              className="relative flex items-center gap-3 px-4 py-2 border border-gray-200 rounded-xl text-left hover:bg-gray-50 transition cursor-pointer"
              aria-label="Открыть корзину"
            >
              <ShoppingCart className="w-5 h-5 text-gray-500" />
              <div>
                <div className="text-xs font-bold text-gray-800 leading-none">Корзина</div>
                <span className="text-[10px] text-gray-400">{cartCount} товаров</span>
              </div>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-4 rounded-full bg-orange-500 text-white text-[10px] font-semibold flex items-center justify-center px-1">
                  {cartCount}
                </span>
              )}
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

      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4 py-6">
          <div className="w-full max-w-3xl rounded-[32px] bg-white shadow-2xl overflow-hidden">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-6 py-5 border-b border-gray-100">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="font-semibold text-gray-900">{activeTab === "cart" ? "Корзина" : "Избранное"}</span>
                  <span className="text-gray-400">{activeTab === "cart" ? cartCount : favoriteCount} товаров</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => openDrawer("cart")}
                    className={`px-4 py-2 rounded-full text-sm ${activeTab === "cart" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-700"}`}
                  >
                    Корзина
                  </button>
                  <button
                    onClick={() => openDrawer("favorites")}
                    className={`px-4 py-2 rounded-full text-sm ${activeTab === "favorites" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-700"}`}
                  >
                    Избранное
                  </button>
                </div>
              </div>
              <button
                onClick={() => setDrawerOpen(false)}
                className="rounded-full p-3 bg-gray-100 hover:bg-gray-200 transition"
                aria-label="Закрыть окно корзины"
              >
                <X className="w-5 h-5 text-gray-700" />
              </button>
            </div>
            <div className="max-h-[70vh] overflow-y-auto px-6 py-5">
              {drawerLoading ? (
                <div className="py-20 text-center text-gray-500">Загрузка...</div>
              ) : drawerItems.length === 0 ? (
                <div className="py-20 text-center text-gray-500">Нет добавленных продуктов.</div>
              ) : (
                <div className="space-y-4">
                  {drawerItems.map((item) => (
                    <div key={item.id} className="flex items-center gap-4 rounded-3xl border border-gray-100 p-4 hover:shadow-sm transition-all">
                      <div className="h-20 w-20 overflow-hidden rounded-3xl bg-gray-100 shrink-0">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-full w-full object-cover object-center"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-900 line-clamp-2 leading-tight">{item.title}</p>
                        <p className="mt-2 text-sm font-bold text-gray-800">{Number(item.price).toLocaleString("ru-RU")} ₽</p>
                      </div>
                      <button
                        onClick={() => handleRemoveDrawerItem(item.id)}
                        className="p-2.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition cursor-pointer"
                        title="Удалить"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-gray-100 px-6 py-5 bg-gray-50">
              <button
                onClick={handleCheckoutClick}
                disabled={drawerItems.length === 0}
                className="w-full sm:w-auto px-6 py-3 text-center rounded-2xl bg-orange-500 text-white font-semibold hover:bg-orange-600 transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Оформить заказ
              </button>
              <button
                onClick={() => setDrawerOpen(false)}
                className="w-full sm:w-auto px-6 py-3 rounded-2xl border border-gray-200 text-gray-700 bg-white hover:bg-gray-100 transition cursor-pointer"
              >
                Закрыть
              </button>
            </div>
          </div>
        </div>
      )}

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

          {/* Mobil Auth Section */}
          <div className="border-b border-gray-100 pb-4">
            {currentUser ? (
              <div className="flex items-center justify-between p-3 border border-gray-100 rounded-2xl bg-gray-50">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold shrink-0">
                    {currentUser[0].toUpperCase()}
                  </div>
                  <div className="text-left">
                    <div className="text-[10px] text-gray-400">Вы вошли как</div>
                    <div className="text-sm font-semibold text-gray-800 max-w-[120px] truncate">{currentUser}</div>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-xl border border-red-200 text-red-500 hover:bg-red-50 text-xs font-semibold cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Выйти
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-2.5 border border-gray-200 rounded-2xl text-gray-700 font-semibold hover:bg-gray-50 transition cursor-pointer text-sm"
              >
                <User className="w-5 h-5 text-gray-400" />
                <span>Войти в аккаунт</span>
              </Link>
            )}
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
            <button
              onClick={() => openDrawer("favorites")}
              className="relative flex flex-col items-center gap-1 p-2 border border-gray-100 rounded-xl bg-gray-50"
              aria-label="Открыть избранное"
            >
              <Heart className="w-5 h-5 text-gray-500" />
              <span>Избранное</span>
              {favoriteCount > 0 && (
                <span className="absolute -top-1 right-2 min-w-[18px] h-4 rounded-full bg-orange-500 text-white text-[10px] font-semibold flex items-center justify-center px-1">
                  {favoriteCount}
                </span>
              )}
            </button>
            <button className="flex flex-col items-center gap-1 p-2 border border-gray-100 rounded-xl bg-gray-50">
              <BarChart3 className="w-5 h-5 text-gray-500" />
              <span>Сравнение</span>
            </button>
            <button
              onClick={() => openDrawer("cart")}
              className="relative flex flex-col items-center gap-1 p-2 border border-gray-100 rounded-xl bg-blue-50 text-blue-700 font-bold"
              aria-label="Открыть корзину"
            >
              <ShoppingCart className="w-5 h-5 text-blue-600" />
              <span>Корзина</span>
              {cartCount > 0 && (
                <span className="absolute -top-1 right-2 min-w-[18px] h-4 rounded-full bg-orange-500 text-white text-[10px] font-semibold flex items-center justify-center px-1">
                  {cartCount}
                </span>
              )}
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