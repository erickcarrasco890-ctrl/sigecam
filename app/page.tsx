import { getChampionships } from "@/lib/championships";

export default async function Home() {
  try {
    const championships = await getChampionships();

    return (
      <main className="min-h-screen bg-[#071A35] text-white p-10">
        <h1 className="text-4xl font-bold mb-8">SIGECAM</h1>

        {championships.length === 0 ? (
          <p>No existen campeonatos.</p>
        ) : (
          championships.map((item) => (
            <div
              key={item.id}
              className="border rounded-lg p-4 mb-4"
            >
              <h2 className="text-2xl font-bold">{item.name}</h2>
              <p>Temporada: {item.season}</p>
              <p>{item.description}</p>
            </div>
          ))
        )}
      </main>
    );
  } catch (error) {
    return (
      <main className="p-10 text-red-500">
        <pre>{JSON.stringify(error, null, 2)}</pre>
      </main>
    );
  }
}