// src/app/proyecto/page.tsx

import Link from "next/link";
import PageHeader from "@/components/pagehander";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function ProyectoPage() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-6 space-y-10">

      <PageHeader
        titulo="Proyecto: Directorio Turístico Interactivo"
        descripcion="Exploración de rutas estáticas, dinámicas y componentes propios con Next.js + shadcn/ui."
        subTitulo="Introducción"
        texto="Este proyecto presenta una lista de ciudades de Colombia, con páginas estáticas, una ruta dinámica y un formulario de contacto."
      />

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>¿Qué encontrarás en este proyecto?</CardTitle>
        </CardHeader>
        <CardContent>
          <p>
            Podrás explorar ciudades colombianas, ver páginas con información real, probar
            rutas dinámicas y enviar un formulario básico sin funcionalidad.
          </p>
        </CardContent>
      </Card>

      <div className="flex gap-4 pt-4">
        <Link href="/proyecto/ciudades">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            Lista de Ciudades
          </button>
        </Link>

        <Link href="/proyecto/contacto">
          <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">
            Contacto
          </button>
        </Link>
      </div>

    </div>
  );
}
