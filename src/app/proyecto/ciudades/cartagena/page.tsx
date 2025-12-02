import Link from "next/link";
import ImageWrapper from "@/components/ImageWrapper";

export default function CartagenaPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-300 to-rose-400 p-8 text-gray-900">
      <div className="max-w-4xl mx-auto space-y-6">

        <h1 className="text-5xl font-extrabold text-center drop-shadow-md">
          Cartagena
        </h1>

        <ImageWrapper 
          src="/images/cartagena.png"
          alt="Cartagena"
          className="shadow-2xl animate-fade"
        />

        <p className="text-lg leading-relaxed">
          Cartagena es una joya histórica con su ciudad amurallada, arquitectura colonial
          y playas tropicales. Es uno de los destinos más visitados del Caribe.
        </p>

        <div className="bg-white/80 p-6 rounded-xl shadow-lg backdrop-blur-md">
          <h3 className="text-2xl font-bold mb-2">Población</h3>
          <p>1.1 millones de habitantes.</p>

          <h3 className="text-2xl font-bold mt-6 mb-2">Atractivos Turísticos</h3>
          <ul className="list-disc ml-6 space-y-1">
            <li><strong>Ciudad Amurallada:</strong> Calles coloniales llenas de historia.</li>
            <li><strong>Castillo de San Felipe:</strong> Fuerte militar colonial icónico.</li>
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
