// src/app/proyecto/ciudades/[nombre]/page.tsx

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import Link from "next/link";

interface CiudadPageProps {
  params: {
    nombre: string;
  };
}

export default function CiudadDinamicaPage({ params }: CiudadPageProps) {
  const nombre = params.nombre;

  return (
    <main className="min-h-screen py-14 px-6 bg-gray-100">
      <h1 className="text-4xl font-bold mb-6 capitalize">
        Ciudad: {nombre}
      </h1>

      <Card className="max-w-xl mx-auto shadow-lg mb-8">
        <CardHeader>
          <CardTitle>Página Dinámica</CardTitle>
        </CardHeader>

        <CardContent>
          <p>
            Esta página muestra el nombre recibido desde la URL mediante 
            <strong> params.nombre</strong>.  
            No contiene información real y sirve únicamente para demostrar 
            rutas dinámicas en Next.js.
          </p>
        </CardContent>
      </Card>

      <Link
        href="/proyecto/ciudades"
        className="px-6 py-3 bg-blue-600 text-white rounded-xl text-lg font-semibold hover:bg-blue-700 transition"
      >
        Volver a Ciudades
      </Link>
    </main>
  );
}
