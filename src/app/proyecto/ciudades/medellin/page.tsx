import Link from "next/link";
import ImageWrapper from "@/components/ImageWrapper";

export default function MedellinPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-200 to-orange-300 p-8 text-gray-900">
      <div className="max-w-4xl mx-auto space-y-6">
        
        <h1 className="text-5xl font-extrabold text-center drop-shadow-md">
          Medellín
        </h1>

        <ImageWrapper 
          src="/images/medellin.png"
          alt="Medellín"
          className="shadow-2xl animate-fade"
        />

        <p className="text-lg leading-relaxed">
          Medellín, conocida como la “Ciudad de la Eterna Primavera”, destaca por su clima agradable,
          innovación urbana y desarrollo cultural vibrante. Es una ciudad moderna rodeada de montañas.
        </p>

        <div className="bg-white/80 p-6 rounded-xl shadow-lg backdrop-blur-md">
          <h3 className="text-2xl font-bold mb-2">Población</h3>
          <p>2.6 millones de habitantes aprox.</p>

          <h3 className="text-2xl font-bold mt-6 mb-2">Atractivos Turísticos</h3>
          <ul className="list-disc ml-6 space-y-1">
            <li><strong>Comuna 13:</strong> Arte urbano, escaleras eléctricas y cultura social.</li>
            <li><strong>Pueblito Paisa:</strong> Mirador tradicional con vista panorámica del valle.</li>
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
