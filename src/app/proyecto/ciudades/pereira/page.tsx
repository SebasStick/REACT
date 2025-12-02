import Link from "next/link";
import ImageWrapper from "@/components/ImageWrapper";

export default function PereiraPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-300 to-purple-500 p-8 text-white">
      <div className="max-w-4xl mx-auto space-y-6">

        <h1 className="text-5xl font-extrabold text-center">Pereira</h1>

        <ImageWrapper 
          src="/images/pereira.png"
          alt="Pereira"
          className="shadow-2xl animate-fade"
        />

        <p className="text-lg leading-relaxed">
          Pereira es el corazón del Eje Cafetero, famosa por su café, sus paisajes,
          su modernidad y su ambiente cálido.
        </p>

        <div className="bg-white/20 p-6 rounded-xl shadow-xl backdrop-blur-md">
          <h3 className="text-2xl font-bold mb-2">Población</h3>
          <p>480.000 habitantes.</p>

          <h3 className="text-2xl font-bold mt-6 mb-2">Atractivos Turísticos</h3>
          <ul className="list-disc ml-6 space-y-1">
            <li><strong>Parque Ukumarí:</strong> Reserva ecológica y centro de conservación.</li>
            <li><strong>Plaza de Bolívar:</strong> Con el icónico “Bolívar Desnudo”.</li>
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
