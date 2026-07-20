"use client";

import Link from "next/link";

const menu = [
  { name: "Inicio", href: "/" },
  { name: "Fixture", href: "/fixture" },
  { name: "Resultados", href: "/resultados" },
  { name: "Posiciones", href: "/posiciones" },
  { name: "Equipos", href: "/equipos" },
  { name: "Noticias", href: "/noticias" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-yellow-500/20 bg-[#071A35]/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <Link href="/" className="flex flex-col">
          <h1 className="text-3xl font-extrabold tracking-wide">
            <span className="text-white">SIGE</span>
            <span className="text-yellow-400">CAM</span>
          </h1>

          <span className="text-xs text-gray-300">
            Sistema Integral de Gestión de Campeonatos
          </span>
        </Link>

        {/* Menú */}
        <nav className="hidden gap-8 text-sm font-semibold lg:flex">
          {menu.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="transition hover:text-yellow-400"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Botón */}
        <button className="rounded-xl bg-yellow-400 px-5 py-2 font-bold text-black transition hover:scale-105">
          ADMIN
        </button>
      </div>
    </header>
  );
}