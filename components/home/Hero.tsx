export default function Hero() {
  return (
    <section className="bg-[#071A35] py-24">
      <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-12 items-center">

        <div>

          <span className="text-yellow-400 font-bold uppercase">
            XXXIX Campeonato Intercooperativas
          </span>

          <h1 className="text-6xl font-black text-white mt-4 leading-tight">
            Bienvenido a
            <br />
            <span className="text-yellow-400">
              SIGECAM
            </span>
          </h1>

          <p className="text-gray-300 text-xl mt-8">
            Sistema Integral de Gestión de Campeonatos.
          </p>

          <div className="flex gap-4 mt-10">

            <button className="bg-yellow-400 text-black px-8 py-4 rounded-xl font-bold">
              Ver Fixture
            </button>

            <button className="border border-white px-8 py-4 rounded-xl">
              Posiciones
            </button>

          </div>

        </div>

        <div className="flex justify-center">

          <div className="w-96 h-96 rounded-full border-4 border-yellow-400 flex items-center justify-center text-center">

            Aquí irá la mascota

          </div>

        </div>

      </div>
    </section>
  );
}