import Navbar from "@/components/layout/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#071A35] text-white">

      {/* Header */}
      <header className="w-full border-b border-yellow-500/20 bg-[#081F3F]">
        <div className="max-w-7xl mx-auto flex items-center justify-between p-6">

          <div>
            <h1 className="text-4xl font-extrabold">
              SIGE<span className="text-yellow-400">CAM</span>
            </h1>

            <p className="text-sm text-gray-300">
              Sistema Integral de Gestión de Campeonatos
            </p>
          </div>

          <div className="text-right">

            <h2 className="font-bold text-xl">
              XXXIX Campeonato
            </h2>

            <p className="text-yellow-400">
              Intercooperativas de Manta 2026
            </p>

          </div>

        </div>
      </header>

      {/* Hero */}

      <section className="max-w-7xl mx-auto py-24 px-8">

        <h2 className="text-6xl font-black leading-tight">

          Bienvenidos a

          <br />

          <span className="text-yellow-400">

            SIGECAM

          </span>

        </h2>

        <p className="mt-8 text-2xl text-gray-300 max-w-3xl">

          La plataforma oficial del
          XXXIX Campeonato Intercooperativas de Manta 2026.

        </p>

        <div className="mt-12 flex gap-6">

          <button className="bg-yellow-400 text-black font-bold px-8 py-4 rounded-xl hover:scale-105 transition">

            Ver Fixture

          </button>

          <button className="border border-white px-8 py-4 rounded-xl hover:bg-white hover:text-black transition">

            Tabla de Posiciones

          </button>

        </div>

      </section>

    </main>
  );
}