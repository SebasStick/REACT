// src/app/proyecto/contacto/page.tsx
import Link from "next/link";
import SectionTitle from "@/components/SectionTitle";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function ContactoPage() {
  return (
    <div className="max-w-3xl mx-auto py-10 px-6">

      {/* Título */}
      <SectionTitle titulo="Contacto" />

      <p className="text-gray-600 mb-6">
        Si deseas dejar un mensaje o comentario, completa el siguiente formulario.
        No es necesario que envíe datos reales; esta sección es solo demostrativa.
      </p>

      {/* FORMULARIO */}
      <form className="space-y-6">

        {/* Nombre */}
        <div>
          <label className="block mb-2 font-medium">Nombre completo</label>
          <Input placeholder="Escribe tu nombre" />
        </div>

        {/* Email */}
        <div>
          <label className="block mb-2 font-medium">Correo electrónico</label>
          <Input type="email" placeholder="ejemplo@correo.com" />
        </div>

        {/* Mensaje */}
        <div>
          <label className="block mb-2 font-medium">Mensaje</label>
          <Textarea placeholder="Escribe tu mensaje aquí..." />
        </div>

        {/* Botón */}
        <Button type="submit" className="w-full">
          Enviar mensaje
        </Button>
      </form>
      <Link href="/proyecto">
          <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition margin-top-6 mt-6">
            Volver
          </button>
        </Link>

    </div>
  );
}
