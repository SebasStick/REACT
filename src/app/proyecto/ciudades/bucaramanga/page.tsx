import Link from "next/link";
import ImageWrapper from "@/components/ImageWrapper";

export default function BucaramangaPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-300 to-emerald-500 p-8 text-gray-800">
      <div className="max-w-4xl mx-auto space-y-6">

        <h1 className="text-5xl font-extrabold text-center">Bucaramanga</h1>

        <ImageWrapper 
          src="/images/bucaramanga.png"
          alt="Bucaramanga"
          className="shadow-2xl animate-fade"
        />

        <p className="text-lg leading-relaxed">
          Bucaramanga es conocida como la “Ciudad Bonita”, famosa por sus parques,
          su naturaleza y su excelente calidad de vida.
        </p>

        <div className="bg-white/70 p-6 rounded-xl shadow-lg backdrop-blur-md">
          <h3 className="text-2xl font-bold mb-2">Población</h3>
          <p>581.000 habitantes.</p>

          <h3 className="text-2xl font-bold mt-6 mb-2">Atractivos Turísticos</h3>
          <ul className="list-disc ml-6 space-y-1">
            <li><strong>Cañón del Chicamocha:</strong> Impresionante paisaje natural.</li>
            <li><strong>Parque García Rovira:</strong> Centro histórico y cultural.</li>
          </ul>
        </div>

        <Link href="/proyecto/ciudades">
          <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition margin-top-6 mt-6">
            ⬅ Volver
          </button>
        </Link>

      </div>
    </div>
  );
}

