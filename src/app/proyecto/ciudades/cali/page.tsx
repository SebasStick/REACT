import Link from "next/link";
import ImageWrapper from "@/components/ImageWrapper";

export default function CaliPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-200 via-lime-300 to-green-400 p-8 text-gray-900">
      <div className="max-w-4xl mx-auto space-y-6">
        
        <h1 className="text-5xl font-extrabold text-center drop-shadow-md">
          Cali
        </h1>

        <ImageWrapper 
          src="/images/cali.png"
          alt="Cali"
          className="shadow-2xl animate-fade"
        />

        <p className="text-lg leading-relaxed">
          Cali es conocida como la capital mundial de la salsa, un lugar lleno de cultura, música,
          deporte y gastronomía representativa del Valle del Cauca.
        </p>

        <div className="bg-white/70 p-6 rounded-xl shadow-lg backdrop-blur-md">
          <h3 className="text-2xl font-bold mb-2">Población</h3>
          <p>2.2 millones de habitantes.</p>

          <h3 className="text-2xl font-bold mt-6 mb-2">Atractivos Turísticos</h3>
          <ul className="list-disc ml-6 space-y-1">
            <li><strong>Cerro de las Tres Cruces:</strong> Lugar emblemático para senderismo.</li>
            <li><strong>Barrio San Antonio:</strong> Arquitectura histórica y vida cultural activa.</li>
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

