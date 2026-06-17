"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import Link from "next/link";
import { 
  Plus, 
  Edit, 
  Trash2, 
  LogOut, 
  Package, 
  FileText, 
  DollarSign, 
  Search, 
  Lock, 
  User, 
  ArrowLeft, 
  Check, 
  AlertTriangle,
  ExternalLink,
  ChevronRight
} from "lucide-react";

type ProductItem = {
  id: string;
  title: string;
  price: string;
  image: string;
  createdAt: string;
};

type OrderItem = {
  id: string;
  title: string;
  price: string;
  image: string;
  username: string;
  createdAt: string;
};

const PRODUCTS_URL = "https://6a3242a17bc5e1c61266cb52.mockapi.io/api/vi/products/products";
const ORDERS_URL = "https://6a3242a17bc5e1c61266cb52.mockapi.io/api/vi/products/orders";

export default function AdminPage() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);

  // Login Form States
  const [loginUser, setLoginUser] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);

  // Tab State
  const [activeTab, setActiveTab] = useState<"products" | "orders">("products");

  // Data States
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [orders, setOrders] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);

  // Filter States
  const [searchQuery, setSearchQuery] = useState("");

  // CRUD Modals/Form States
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ProductItem | null>(null);
  const [productTitle, setProductTitle] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [productImage, setProductImage] = useState("");

  const [showOrderModal, setShowOrderModal] = useState(false);
  const [editingOrder, setEditingOrder] = useState<OrderItem | null>(null);
  const [orderTitle, setOrderTitle] = useState("");
  const [orderPrice, setOrderPrice] = useState("");
  const [orderImage, setOrderImage] = useState("");
  const [orderUsername, setOrderUsername] = useState("");

  // Notification states
  const [successToast, setSuccessToast] = useState<string | null>(null);

  // 1. Check Authentication on Mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const logged = window.localStorage.getItem("isAdminLoggedIn") === "true";
      setIsAdmin(logged);
      setCheckingAuth(false);
      if (logged) {
        fetchData();
      }
    }
  }, []);

  // Show auto-dismissing toast
  const triggerToast = (msg: string) => {
    setSuccessToast(msg);
    setTimeout(() => {
      setSuccessToast(null);
    }, 3000);
  };

  // 2. Fetch Data from Backend
  const fetchData = async () => {
    setLoading(true);
    setDataError(null);
    try {
      const [prodRes, ordRes] = await Promise.all([
        axios.get<ProductItem[]>(PRODUCTS_URL),
        axios.get<OrderItem[]>(ORDERS_URL)
      ]);
      setProducts(prodRes.data || []);
      setOrders(ordRes.data || []);
    } catch (err) {
      console.error(err);
      setDataError("Не удалось получить данные с сервера. Проверьте подключение к сети.");
    } finally {
      setLoading(false);
    }
  };

  // 3. Admin Login Handler
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);

    if (loginUser === "admin" && loginPass === "admin") {
      if (typeof window !== "undefined") {
        window.localStorage.setItem("isAdminLoggedIn", "true");
      }
      setIsAdmin(true);
      fetchData();
      triggerToast("Вы успешно вошли в панель управления!");
    } else {
      setLoginError("Неверное имя пользователя или пароль.");
    }
  };

  // 4. Admin Logout Handler
  const handleLogout = () => {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem("isAdminLoggedIn");
    }
    setIsAdmin(false);
    setProducts([]);
    setOrders([]);
    triggerToast("Вы вышли из панели управления.");
  };

  // 5. CRUD Product Handlers
  const handleOpenAddProduct = () => {
    setEditingProduct(null);
    setProductTitle("");
    setProductPrice("");
    setProductImage("https://picsum.photos/seed/sports/600/400"); // default high quality placeholder
    setShowProductModal(true);
  };

  const handleOpenEditProduct = (prod: ProductItem) => {
    setEditingProduct(prod);
    setProductTitle(prod.title);
    setProductPrice(prod.price);
    setProductImage(prod.image);
    setShowProductModal(true);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!productTitle.trim() || !productPrice.trim() || !productImage.trim()) {
      alert("Пожалуйста, заполните все поля.");
      return;
    }

    setLoading(true);
    try {
      if (editingProduct) {
        // Edit mode (PUT)
        const res = await axios.put<ProductItem>(`${PRODUCTS_URL}/${editingProduct.id}`, {
          title: productTitle.trim(),
          price: productPrice.trim(),
          image: productImage.trim()
        });
        setProducts(products.map((p) => (p.id === editingProduct.id ? res.data : p)));
        triggerToast("Товар успешно обновлен!");
      } else {
        // Add mode (POST)
        const res = await axios.post<ProductItem>(PRODUCTS_URL, {
          title: productTitle.trim(),
          price: productPrice.trim(),
          image: productImage.trim(),
          createdAt: new Date().toISOString()
        });
        setProducts([res.data, ...products]);
        triggerToast("Товар успешно добавлен!");
      }
      setShowProductModal(false);
    } catch (err) {
      console.error(err);
      alert("Ошибка при сохранении товара.");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm("Вы уверены, что хотите удалить этот товар?")) return;

    setLoading(true);
    try {
      await axios.delete(`${PRODUCTS_URL}/${id}`);
      setProducts(products.filter((p) => p.id !== id));
      triggerToast("Товар удален!");
    } catch (err) {
      console.error(err);
      alert("Ошибка при удалении товара.");
    } finally {
      setLoading(false);
    }
  };

  // 6. CRUD Order Handlers
  const handleOpenEditOrder = (ord: OrderItem) => {
    setEditingOrder(ord);
    setOrderTitle(ord.title);
    setOrderPrice(ord.price);
    setOrderImage(ord.image);
    setOrderUsername(ord.username);
    setShowOrderModal(true);
  };

  const handleSaveOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderTitle.trim() || !orderPrice.trim() || !orderImage.trim() || !orderUsername.trim()) {
      alert("Пожалуйста, заполните все поля.");
      return;
    }

    setLoading(true);
    try {
      if (editingOrder) {
        // Edit mode (PUT)
        const res = await axios.put<OrderItem>(`${ORDERS_URL}/${editingOrder.id}`, {
          title: orderTitle.trim(),
          price: orderPrice.trim(),
          image: orderImage.trim(),
          username: orderUsername.trim()
        });
        setOrders(orders.map((o) => (o.id === editingOrder.id ? res.data : o)));
        triggerToast("Заказ обновлен успешно!");
      }
      setShowOrderModal(false);
    } catch (err) {
      console.error(err);
      alert("Ошибка при сохранении изменений заказа.");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteOrder = async (id: string) => {
    if (!confirm("Вы уверены, что хотите удалить эту запись заказа?")) return;

    setLoading(true);
    try {
      await axios.delete(`${ORDERS_URL}/${id}`);
      setOrders(orders.filter((o) => o.id !== id));
      triggerToast("Заказ удален из системы!");
    } catch (err) {
      console.error(err);
      alert("Ошибка при удалении заказа.");
    } finally {
      setLoading(false);
    }
  };

  // 7. Stats calculation
  const totalRevenue = orders.reduce((sum, o) => sum + Number(o.price || 0), 0);

  // Filters logic
  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.price.includes(searchQuery)
  );

  const filteredOrders = orders.filter((o) =>
    o.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
    o.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    o.id.includes(searchQuery)
  );

  if (checkingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
        <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  // A. RENDER LOGIN SCREEN (IF NOT ADMIN LOGGED IN)
  if (!isAdmin) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-slate-950 px-4 text-slate-100">
        <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden">
          {/* Cyber Gradient glow */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-violet-500/10 rounded-full blur-3xl"></div>

          <Link href="/" className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-blue-400 transition mb-6">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Вернуться на сайт</span>
          </Link>

          <div className="mb-8 text-center md:text-left">
            <h1 className="text-2xl font-black tracking-tight text-white flex items-center justify-center md:justify-start gap-2">
              <Lock className="w-6 h-6 text-blue-500" />
              <span>Панель Администратора</span>
            </h1>
            <p className="text-xs text-slate-400 mt-2">
              Для входа укажите данные администратора сайта.
            </p>
          </div>

          {loginError && (
            <div className="mb-5 flex items-start gap-2.5 p-3 rounded-2xl bg-red-950/40 text-red-400 text-xs border border-red-900/50 animate-fadeIn">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Логин</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="admin"
                  value={loginUser}
                  onChange={(e) => setLoginUser(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-950 border border-slate-800 rounded-2xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm transition-all text-white placeholder-slate-600"
                  required
                />
                <User className="w-5 h-5 text-slate-600 absolute left-4 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Пароль</label>
              <div className="relative">
                <input
                  type="password"
                  placeholder="••••"
                  value={loginPass}
                  onChange={(e) => setLoginPass(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-950 border border-slate-800 rounded-2xl focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm transition-all text-white placeholder-slate-600"
                  required
                />
                <Lock className="w-5 h-5 text-slate-600 absolute left-4 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold rounded-2xl shadow-lg transition-all duration-200 text-sm cursor-pointer mt-2"
            >
              Войти в систему
            </button>
          </form>
        </div>
      </div>
    );
  }

  // B. RENDER ADMIN DASHBOARD (IF LOGGED IN)
  return (
    <div className="min-h-screen flex bg-slate-950 text-slate-100 font-sans">
      
      {/* SUCCESS TOAST */}
      {successToast && (
        <div className="fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-3 bg-slate-900 border border-emerald-500/30 text-emerald-400 text-sm font-semibold rounded-2xl shadow-xl animate-slideIn">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{successToast}</span>
        </div>
      )}

      {/* SIDEBAR PANEL */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800/80 p-6 flex flex-col justify-between hidden md:flex shrink-0">
        <div className="space-y-8">
          {/* Logo / Title */}
          <div>
            <div className="flex items-center gap-2 px-2">
              <Package className="w-6 h-6 text-blue-500" />
              <span className="font-black text-lg tracking-tight text-white">Админ-Панель</span>
            </div>
            <div className="mt-1.5 px-2 text-[10px] text-slate-500 font-semibold tracking-wider uppercase">Управление магазином</div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            <button
              onClick={() => { setActiveTab("products"); setSearchQuery(""); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all cursor-pointer ${
                activeTab === "products" 
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/10" 
                  : "text-slate-400 hover:text-white hover:bg-slate-800/40"
              }`}
            >
              <Package className="w-4 h-4" />
              <span>Товары</span>
            </button>

            <button
              onClick={() => { setActiveTab("orders"); setSearchQuery(""); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all cursor-pointer ${
                activeTab === "orders" 
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/10" 
                  : "text-slate-400 hover:text-white hover:bg-slate-800/40"
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Заказы</span>
            </button>
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="space-y-3.5 pt-4 border-t border-slate-800/60">
          <Link href="/" className="flex items-center justify-between px-3 py-2 text-xs text-slate-400 hover:text-blue-400 transition">
            <span>На сайт магазина</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-4 py-2.5 rounded-2xl text-xs font-semibold text-red-400 hover:text-red-300 hover:bg-red-950/20 border border-transparent hover:border-red-900/30 transition cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Выйти из сессии</span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col min-w-0 bg-slate-950 overflow-y-auto">
        
        {/* Top Header */}
        <header className="px-6 py-5 bg-slate-900/30 border-b border-slate-900 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-bold text-white capitalize md:normal-case">
              {activeTab === "products" ? "Управление Товарами" : "Управление Заказами"}
            </h2>
            <div className="hidden md:flex items-center gap-1 text-xs text-slate-500 font-semibold">
              <ChevronRight className="w-3.5 h-3.5" />
              <span>Панель управления</span>
              <ChevronRight className="w-3.5 h-3.5" />
              <span>{activeTab === "products" ? "Товары" : "Заказы"}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Quick Actions (Add item) */}
            {activeTab === "products" && (
              <button
                onClick={handleOpenAddProduct}
                className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition cursor-pointer shadow-md shadow-emerald-700/10"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Добавить товар</span>
              </button>
            )}
            {/* Mobile Log out */}
            <button
              onClick={handleLogout}
              className="md:hidden p-2 text-red-400 hover:bg-slate-900 rounded-xl"
              title="Выйти"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Dashboard stats & Tables Container */}
        <div className="p-6 space-y-6 flex-1">
          
          {/* KPI CARDS GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {/* Total products */}
            <div className="bg-slate-900 border border-slate-800/70 p-5 rounded-3xl flex items-center gap-4 relative overflow-hidden">
              <div className="p-3.5 bg-blue-500/10 rounded-2xl text-blue-500">
                <Package className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Всего товаров</p>
                <h3 className="text-2xl font-black text-white mt-1">{products.length}</h3>
              </div>
            </div>

            {/* Total orders */}
            <div className="bg-slate-900 border border-slate-800/70 p-5 rounded-3xl flex items-center gap-4 relative overflow-hidden">
              <div className="p-3.5 bg-violet-500/10 rounded-2xl text-violet-500">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Всего заказов</p>
                <h3 className="text-2xl font-black text-white mt-1">{orders.length}</h3>
              </div>
            </div>

            {/* Total Revenue */}
            <div className="bg-slate-900 border border-slate-800/70 p-5 rounded-3xl flex items-center gap-4 relative overflow-hidden">
              <div className="p-3.5 bg-emerald-500/10 rounded-2xl text-emerald-500">
                <DollarSign className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Общая сумма</p>
                <h3 className="text-2xl font-black text-emerald-400 mt-1">{totalRevenue.toLocaleString("ru-RU")} ₽</h3>
              </div>
            </div>
          </div>

          {/* MOBILE NAVIGATION TABS (visible only on mobile) */}
          <div className="flex border border-slate-800 rounded-2xl overflow-hidden md:hidden">
            <button
              onClick={() => { setActiveTab("products"); setSearchQuery(""); }}
              className={`flex-1 py-3 text-center text-xs font-bold transition cursor-pointer ${
                activeTab === "products" ? "bg-slate-800 text-white" : "text-slate-400 bg-transparent"
              }`}
            >
              Товары
            </button>
            <button
              onClick={() => { setActiveTab("orders"); setSearchQuery(""); }}
              className={`flex-1 py-3 text-center text-xs font-bold transition cursor-pointer ${
                activeTab === "orders" ? "bg-slate-800 text-white" : "text-slate-400 bg-transparent"
              }`}
            >
              Заказы ({orders.length})
            </button>
          </div>

          {/* TABLE BOX */}
          <div className="bg-slate-900 border border-slate-800/80 rounded-3xl overflow-hidden shadow-xl">
            
            {/* Search and control header */}
            <div className="p-5 border-b border-slate-800/80 flex flex-col sm:flex-row gap-4 justify-between items-center bg-slate-900/40">
              <div className="relative w-full sm:max-w-xs">
                <input
                  type="text"
                  placeholder="Быстрый поиск..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-blue-500 text-xs text-white placeholder-slate-600"
                />
                <Search className="w-4 h-4 text-slate-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>

              <button
                onClick={fetchData}
                className="w-full sm:w-auto px-4 py-2 bg-slate-850 hover:bg-slate-800 border border-slate-800 rounded-xl text-xs font-bold transition text-slate-300 cursor-pointer"
              >
                Обновить
              </button>
            </div>

            {/* Error or Loader */}
            {loading ? (
              <div className="py-24 text-center">
                <div className="w-10 h-10 border-3 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-xs text-slate-500">Запрос данных с сервера...</p>
              </div>
            ) : dataError ? (
              <div className="py-20 text-center px-4">
                <AlertTriangle className="w-10 h-10 text-red-500 mx-auto mb-3" />
                <p className="text-xs text-slate-400">{dataError}</p>
              </div>
            ) : (
              <>
                {/* 1. PRODUCTS TAB CONTENT */}
                {activeTab === "products" && (
                  <div className="overflow-x-auto">
                    {filteredProducts.length === 0 ? (
                      <div className="py-20 text-center text-xs text-slate-500">Товары не найдены</div>
                    ) : (
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-slate-850 text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-950/20">
                            <th className="p-4 pl-6">ID</th>
                            <th className="p-4">Фото</th>
                            <th className="p-4">Название</th>
                            <th className="p-4">Цена</th>
                            <th className="p-4">Создан</th>
                            <th className="p-4 pr-6 text-right">Действия</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-850">
                          {filteredProducts.map((prod) => (
                            <tr key={prod.id} className="hover:bg-slate-800/10 transition-colors">
                              <td className="p-4 pl-6 text-slate-500 font-mono">#{prod.id}</td>
                              <td className="p-4">
                                <div className="h-10 w-10 overflow-hidden rounded-xl bg-slate-800 border border-slate-800">
                                  <img src={prod.image} alt="" className="h-full w-full object-cover" />
                                </div>
                              </td>
                              <td className="p-4 text-white font-semibold max-w-[200px] truncate">{prod.title}</td>
                              <td className="p-4 font-bold text-blue-400">{Number(prod.price).toLocaleString("ru-RU")} ₽</td>
                              <td className="p-4 text-slate-500">{new Date(prod.createdAt).toLocaleDateString("ru-RU")}</td>
                              <td className="p-4 pr-6 text-right">
                                <div className="inline-flex gap-2">
                                  <button
                                    onClick={() => handleOpenEditProduct(prod)}
                                    className="p-2 bg-slate-800 hover:bg-blue-900/30 text-slate-400 hover:text-blue-400 rounded-lg transition cursor-pointer"
                                    title="Редактировать"
                                  >
                                    <Edit className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    onClick={() => handleDeleteProduct(prod.id)}
                                    className="p-2 bg-slate-800 hover:bg-red-950/30 text-slate-400 hover:text-red-400 rounded-lg transition cursor-pointer"
                                    title="Удалить"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </div>
                )}

                {/* 2. ORDERS TAB CONTENT */}
                {activeTab === "orders" && (
                  <div className="overflow-x-auto">
                    {filteredOrders.length === 0 ? (
                      <div className="py-20 text-center text-xs text-slate-500">Заказы не найдены</div>
                    ) : (
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-slate-850 text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-950/20">
                            <th className="p-4 pl-6">ID Заказа</th>
                            <th className="p-4">Клиент</th>
                            <th className="p-4">Товар</th>
                            <th className="p-4">Цена</th>
                            <th className="p-4">Дата оформления</th>
                            <th className="p-4 pr-6 text-right">Действия</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-850">
                          {filteredOrders.map((ord) => (
                            <tr key={ord.id} className="hover:bg-slate-800/10 transition-colors">
                              <td className="p-4 pl-6 text-slate-500 font-mono">#{ord.id}</td>
                              <td className="p-4 text-emerald-400 font-bold">{ord.username}</td>
                              <td className="p-4 flex items-center gap-3">
                                <div className="h-8 w-8 overflow-hidden rounded-lg bg-slate-800 shrink-0">
                                  <img src={ord.image} alt="" className="h-full w-full object-cover" />
                                </div>
                                <span className="text-white max-w-[200px] truncate leading-normal">{ord.title}</span>
                              </td>
                              <td className="p-4 font-bold text-blue-400">{Number(ord.price).toLocaleString("ru-RU")} ₽</td>
                              <td className="p-4 text-slate-500">{new Date(ord.createdAt).toLocaleString("ru-RU")}</td>
                              <td className="p-4 pr-6 text-right">
                                <div className="inline-flex gap-2">
                                  <button
                                    onClick={() => handleOpenEditOrder(ord)}
                                    className="p-2 bg-slate-800 hover:bg-blue-900/30 text-slate-400 hover:text-blue-400 rounded-lg transition cursor-pointer"
                                    title="Редактировать заказ"
                                  >
                                    <Edit className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    onClick={() => handleDeleteOrder(ord.id)}
                                    className="p-2 bg-slate-800 hover:bg-red-950/30 text-slate-400 hover:text-red-400 rounded-lg transition cursor-pointer"
                                    title="Удалить заказ"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </main>

      {/* C. PRODUCT MODAL (ADD / EDIT) */}
      {showProductModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 animate-fadeIn">
          <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl p-6 relative">
            <h3 className="text-lg font-bold text-white mb-6">
              {editingProduct ? "Редактировать товар" : "Добавить новый товар"}
            </h3>

            <form onSubmit={handleSaveProduct} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Название товара</label>
                <input
                  type="text"
                  value={productTitle}
                  onChange={(e) => setProductTitle(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-blue-500 text-sm text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Цена товара (₽)</label>
                <input
                  type="number"
                  step="0.01"
                  value={productPrice}
                  onChange={(e) => setProductPrice(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-blue-500 text-sm text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Ссылка на изображение</label>
                <input
                  type="url"
                  value={productImage}
                  onChange={(e) => setProductImage(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-blue-500 text-sm text-white"
                  required
                />
              </div>

              <div className="flex gap-3 justify-end pt-4 border-t border-slate-850 mt-6">
                <button
                  type="button"
                  onClick={() => setShowProductModal(false)}
                  className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-xl transition cursor-pointer"
                >
                  Отмена
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition cursor-pointer"
                >
                  {loading ? "Сохранение..." : "Сохранить"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* D. ORDER MODAL (EDIT ONLY) */}
      {showOrderModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 animate-fadeIn">
          <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl p-6 relative">
            <h3 className="text-lg font-bold text-white mb-6">Редактировать заказ</h3>

            <form onSubmit={handleSaveOrder} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Имя пользователя (Покупатель)</label>
                <input
                  type="text"
                  value={orderUsername}
                  onChange={(e) => setOrderUsername(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-blue-500 text-sm text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Название товара</label>
                <input
                  type="text"
                  value={orderTitle}
                  onChange={(e) => setOrderTitle(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-blue-500 text-sm text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Цена товара (₽)</label>
                <input
                  type="number"
                  step="0.01"
                  value={orderPrice}
                  onChange={(e) => setOrderPrice(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-blue-500 text-sm text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Ссылка на изображение</label>
                <input
                  type="url"
                  value={orderImage}
                  onChange={(e) => setOrderImage(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:border-blue-500 text-sm text-white"
                  required
                />
              </div>

              <div className="flex gap-3 justify-end pt-4 border-t border-slate-850 mt-6">
                <button
                  type="button"
                  onClick={() => setShowOrderModal(false)}
                  className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-xl transition cursor-pointer"
                >
                  Отмена
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition cursor-pointer"
                >
                  {loading ? "Сохранение..." : "Сохранить"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
