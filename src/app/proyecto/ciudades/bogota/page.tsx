import Link from "next/link";
import ImageWrapper from "@/components/ImageWrapper";

export default function BogotaPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 to-blue-600 p-8 text-white">
      <div className="max-w-4xl mx-auto space-y-6">
        
        <h1 className="text-5xl font-extrabold text-center">Bogotá</h1>

        <ImageWrapper 
          src="/images/bogota.png"
          alt="Bogotá"
          className="shadow-2xl animate-fade"
        />

        <p className="text-lg leading-relaxed">
          Bogotá es la capital de Colombia, un centro cultural e histórico con una mezcla de arquitectura
          colonial y moderna. Alberga museos, teatros y una vida urbana intensa.
        </p>

        <div className="bg-white/10 p-6 rounded-xl shadow-lg backdrop-blur-md">
          <h3 className="text-2xl font-bold mb-2">Población</h3>
          <p>7.9 millones de habitantes.</p>

          <h3 className="text-2xl font-bold mt-6 mb-2">Atractivos Turísticos</h3>
          <ul className="list-disc ml-6 space-y-1">
            <li><strong>Cerro de Monserrate:</strong> Santuario con vista panorámica espectacular.</li>
            <li><strong>Museo del Oro:</strong> Colección de orfebrería prehispánica más grande del mundo.</li>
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
