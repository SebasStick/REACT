// src/app/page.tsx

import Link from "next/link";
import { Button } from "@/components/ui/button";
import StudentCard from "@/components/StudentCard";

export default function HomePage() {
  return (
    <div className="max-w-3xl mx-auto py-12 px-6 space-y-8">

      <h1 className="text-4xl font-bold text-center">
        Página del Estudiante
      </h1>

      <StudentCard
        nombre="Sebastian Stick Mosquera Chala"
        programa="Tecnólogo en Desarrollo de Software – SENA"
        imagen="/images/avatar.png"
        descripcion="Soy un estudiante apasionado por el desarrollo web, React, Next.js y la creación de proyectos funcionales."
      />

      <div className="flex justify-center pt-6">
        <Link href="/proyecto">
          <Button>Ir al Proyecto</Button>
        </Link>
      </div>

    </div>
  );
}

