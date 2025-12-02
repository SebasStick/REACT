// src/app/proyecto/ciudades/page.tsx
import CityCard from "@/components/CityCard";
import GridContainer from "@/components/GridContainer";
import Link from "next/link";

export default function CiudadesPage() {
  const ciudades = [
    { nombre: "medellin", titulo: "Medellín", imagen: "/images/medellin.png" },
    { nombre: "bogota", titulo: "Bogotá", imagen: "/images/bogota.png" },
    { nombre: "cali", titulo: "Cali", imagen: "/images/cali.png" },
    { nombre: "cartagena", titulo: "Cartagena", imagen: "/images/cartagena.png" },
    { nombre: "bucaramanga", titulo: "Bucaramanga", imagen: "/images/bucaramanga.png" },
    { nombre: "pereira", titulo: "Pereira", imagen: "/images/pereira.png" },
  ];

  return (
    <main className="min-h-screen py-12 px-6 bg-gray-50">
      <Link href="/proyecto">
                <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition margin-top-6 mt-6">
                  Volver
                </button>
              </Link>
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-6 text-center">Lista de Ciudades</h1>
        <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
          Selecciona una ciudad para ver su página estática con información de población y atractivos.
        </p>

        <GridContainer>
          {ciudades.map((c) => (
            <CityCard key={c.nombre} nombre={c.nombre} titulo={c.titulo} imagen={c.imagen} />
          ))}
        </GridContainer>
      </div>
    </main>
  );
}
