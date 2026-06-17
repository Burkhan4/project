"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { User, Lock, ArrowLeft, LogIn, CheckCircle, AlertCircle } from "lucide-react";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/";

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Redirect if user is already logged in
  useEffect(() => {
    if (typeof window !== "undefined") {
      const current = window.localStorage.getItem("currentUser");
      if (current) {
        router.replace(redirect);
      }
    }
  }, [redirect, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const trimmedUsername = username.trim();
    const trimmedPassword = password.trim();

    if (!trimmedUsername || !trimmedPassword) {
      setError("Пожалуйста, заполните все поля.");
      return;
    }

    if (trimmedUsername.length < 3) {
      setError("Имя пользователя должно быть не менее 3 символов.");
      return;
    }

    if (trimmedPassword.length < 4) {
      setError("Пароль должен быть не менее 4 символов.");
      return;
    }

    setLoading(true);

    // Simulated network delay for premium feel
    setTimeout(() => {
      try {
        const storedUsers = window.localStorage.getItem("registeredUsers");
        const users = storedUsers ? JSON.parse(storedUsers) : [];

        const existingUser = users.find(
          (u: any) => u.username.toLowerCase() === trimmedUsername.toLowerCase()
        );

        if (existingUser) {
          // Account exists, check password
          if (existingUser.password === trimmedPassword) {
            window.localStorage.setItem("currentUser", existingUser.username);
            window.dispatchEvent(new Event("userAuthUpdated"));
            setSuccess("Вы успешно вошли в аккаунт!");
            setTimeout(() => {
              router.push(redirect);
            }, 1000);
          } else {
            setError("Неверный пароль. Попробуйте еще раз.");
            setLoading(false);
          }
        } else {
          // Register new account
          const newUser = { username: trimmedUsername, password: trimmedPassword };
          users.push(newUser);
          window.localStorage.setItem("registeredUsers", JSON.stringify(users));
          window.localStorage.setItem("currentUser", trimmedUsername);
          window.dispatchEvent(new Event("userAuthUpdated"));
          setSuccess("Новый аккаунт создан! Вход выполнен.");
          setTimeout(() => {
            router.push(redirect);
          }, 1200);
        }
      } catch (err) {
        console.error(err);
        setError("Произошла системная ошибка. Попробуйте позже.");
        setLoading(false);
      }
    }, 800);
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white rounded-3xl border border-gray-100 shadow-[0_15px_40px_rgba(0,0,0,0.04)] p-8 md:p-10 relative overflow-hidden">
        {/* Background Accent Gradients */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-blue-100 rounded-full blur-3xl -mr-10 -mt-10 opacity-60"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-orange-100 rounded-full blur-3xl -ml-16 -mb-16 opacity-60"></div>

        {/* Back Link */}
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-xs text-gray-500 hover:text-blue-600 transition mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>На главную</span>
        </Link>

        {/* Title Section */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 leading-tight">Вход в личный кабинет</h1>
          <p className="text-xs text-gray-500 mt-2 leading-relaxed">
            Введите имя пользователя и пароль. Если у вас ещё нет аккаунта, он будет создан автоматически при первом входе.
          </p>
        </div>

        {/* Status Alerts */}
        {error && (
          <div className="mb-5 flex items-start gap-2.5 p-3.5 rounded-2xl bg-red-50 text-red-700 text-xs border border-red-100 animate-fadeIn">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="mb-5 flex items-start gap-2.5 p-3.5 rounded-2xl bg-green-50 text-green-700 text-xs border border-green-100 animate-fadeIn">
            <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{success}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Username Field */}
          <div>
            <label htmlFor="username" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
              Имя пользователя
            </label>
            <div className="relative">
              <input
                id="username"
                type="text"
                placeholder="Например, Kathryne"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                disabled={loading}
                className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:border-blue-500 text-sm transition-all bg-gray-50/50 disabled:opacity-60"
              />
              <User className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* Password Field */}
          <div>
            <label htmlFor="password" className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
              Пароль
            </label>
            <div className="relative">
              <input
                id="password"
                type="password"
                placeholder="Ваш пароль"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:border-blue-500 text-sm transition-all bg-gray-50/50 disabled:opacity-60"
              />
              <Lock className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 transform active:scale-98 text-sm cursor-pointer disabled:opacity-50 disabled:pointer-events-none mt-2"
          >
            {loading ? (
              <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            ) : (
              <>
                <LogIn className="w-4 h-4" />
                <span>Войти / Создать аккаунт</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-[75vh] flex items-center justify-center">
        <div className="w-8 h-8 border-3 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    }>
      <LoginForm />
    </Suspense>
  );
}
